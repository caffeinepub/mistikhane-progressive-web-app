package xyz.caffeine.mistikhane

import android.os.Bundle
import android.webkit.WebView
import android.webkit.WebViewClient
import android.webkit.WebChromeClient
import android.webkit.ValueCallback
import android.net.Uri
import android.content.Intent
import android.provider.MediaStore
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.FileProvider
import android.Manifest
import android.content.pm.PackageManager
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat
import android.widget.Toast
import android.widget.FrameLayout
import android.view.View
import android.view.ViewGroup
import android.webkit.WebSettings
import android.content.SharedPreferences
import com.google.android.gms.ads.MobileAds
import com.google.android.gms.ads.AdRequest
import com.google.android.gms.ads.AdView
import com.google.android.gms.ads.AdSize
import com.google.android.gms.ads.AdListener
import com.google.android.gms.ads.LoadAdError
import com.google.android.gms.ads.interstitial.InterstitialAd
import com.google.android.gms.ads.interstitial.InterstitialAdLoadCallback
import java.io.File
import java.net.URL
import kotlinx.coroutines.*
import org.json.JSONObject

class MainActivity : AppCompatActivity() {
    private lateinit var webView: WebView
    private var filePathCallback: ValueCallback<Array<Uri>>? = null
    private val FILE_CHOOSER_REQUEST_CODE = 1
    private val PERMISSION_REQUEST_CODE = 100
    
    // Ad views
    private var bannerAdView: AdView? = null
    private var interstitialAd: InterstitialAd? = null
    private var lastInterstitialTime: Long = 0
    private val INTERSTITIAL_COOLDOWN_MS = 120000L // 2 minutes between interstitials
    
    // Version checking
    private lateinit var sharedPreferences: SharedPreferences
    private val PREFS_NAME = "MistikHanePrefs"
    private val KEY_CACHED_VERSION = "cached_version"
    private val PWA_URL = "https://mistikhane-progressive-web-app-cfs.caffeine.xyz"
    private val MANIFEST_URL = "$PWA_URL/manifest.json"
    
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)
        
        // Initialize SharedPreferences
        sharedPreferences = getSharedPreferences(PREFS_NAME, MODE_PRIVATE)
        
        // Initialize Mobile Ads SDK
        MobileAds.initialize(this) { initializationStatus ->
            // SDK initialized
        }
        
        webView = findViewById(R.id.webView)
        setupWebView()
        loadBannerAd()
        preloadInterstitialAd()
        
        // Check version and load PWA
        checkVersionAndLoad()
    }
    
    private fun checkVersionAndLoad() {
        // Launch coroutine to check version asynchronously
        CoroutineScope(Dispatchers.IO).launch {
            try {
                // Fetch manifest.json from server
                val manifestJson = URL(MANIFEST_URL).readText()
                val jsonObject = JSONObject(manifestJson)
                val serverVersion = jsonObject.optString("version", "1.0.0")
                
                // Get cached version from SharedPreferences
                val cachedVersion = sharedPreferences.getString(KEY_CACHED_VERSION, "")
                
                withContext(Dispatchers.Main) {
                    if (serverVersion != cachedVersion) {
                        // Version differs - clear cache and reload
                        webView.clearCache(true)
                        
                        // Update stored version
                        sharedPreferences.edit().putString(KEY_CACHED_VERSION, serverVersion).apply()
                        
                        // Load PWA URL
                        webView.loadUrl(PWA_URL)
                    } else {
                        // Version matches - just load normally
                        webView.loadUrl(PWA_URL)
                    }
                }
            } catch (e: Exception) {
                // If version check fails, just load the PWA normally
                withContext(Dispatchers.Main) {
                    webView.loadUrl(PWA_URL)
                }
            }
        }
    }
    
    private fun setupWebView() {
        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            allowFileAccess = true
            allowContentAccess = true
            setSupportZoom(true)
            builtInZoomControls = false
            displayZoomControls = false
            // Keep offline functionality active
            cacheMode = WebSettings.LOAD_CACHE_ELSE_NETWORK
        }
        
        webView.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView?, url: String?): Boolean {
                // Track navigation for interstitial ad opportunities
                url?.let { checkAndShowInterstitial(it) }
                return false
            }
        }
        
        webView.webChromeClient = object : WebChromeClient() {
            override fun onShowFileChooser(
                webView: WebView?,
                filePathCallback: ValueCallback<Array<Uri>>?,
                fileChooserParams: FileChooserParams?
            ): Boolean {
                this@MainActivity.filePathCallback?.onReceiveValue(null)
                this@MainActivity.filePathCallback = filePathCallback
                
                if (checkPermissions()) {
                    openFileChooser()
                } else {
                    requestPermissions()
                }
                return true
            }
        }
    }
    
    private fun loadBannerAd() {
        val bannerContainer = findViewById<FrameLayout>(R.id.bannerAdContainer)
        
        bannerAdView = AdView(this).apply {
            adUnitId = "ca-app-pub-7936595519986908/3338190685"
            setAdSize(AdSize.BANNER)
            
            adListener = object : AdListener() {
                override fun onAdLoaded() {
                    // Soft fade-in animation
                    alpha = 0f
                    visibility = View.VISIBLE
                    animate()
                        .alpha(1f)
                        .setDuration(500)
                        .start()
                }
                
                override fun onAdFailedToLoad(error: LoadAdError) {
                    // Hide container on failure - no blank space
                    visibility = View.GONE
                }
            }
        }
        
        bannerContainer.addView(bannerAdView)
        
        val adRequest = AdRequest.Builder().build()
        bannerAdView?.loadAd(adRequest)
    }
    
    private fun preloadInterstitialAd() {
        val adRequest = AdRequest.Builder().build()
        
        InterstitialAd.load(
            this,
            "ca-app-pub-7936595519986908/5661279300",
            adRequest,
            object : InterstitialAdLoadCallback() {
                override fun onAdLoaded(ad: InterstitialAd) {
                    interstitialAd = ad
                }
                
                override fun onAdFailedToLoad(error: LoadAdError) {
                    interstitialAd = null
                }
            }
        )
    }
    
    private fun checkAndShowInterstitial(url: String) {
        // Only show interstitial for major section transitions
        val majorSections = listOf(
            "frekanshane",
            "burc-yorumlari",
            "mini-oyunlar",
            "tarot-fali",
            "yildizname",
            "ruya-yorumlari",
            "kahve-fali",
            "el-fali"
        )
        
        val isMajorTransition = majorSections.any { url.contains(it) }
        val currentTime = System.currentTimeMillis()
        val cooldownPassed = (currentTime - lastInterstitialTime) > INTERSTITIAL_COOLDOWN_MS
        
        if (isMajorTransition && cooldownPassed && interstitialAd != null) {
            interstitialAd?.show(this)
            lastInterstitialTime = currentTime
            
            // Preload next interstitial
            preloadInterstitialAd()
        }
    }
    
    private fun checkPermissions(): Boolean {
        return if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.TIRAMISU) {
            ContextCompat.checkSelfPermission(
                this,
                Manifest.permission.READ_MEDIA_IMAGES
            ) == PackageManager.PERMISSION_GRANTED
        } else {
            ContextCompat.checkSelfPermission(
                this,
                Manifest.permission.READ_EXTERNAL_STORAGE
            ) == PackageManager.PERMISSION_GRANTED
        }
    }
    
    private fun requestPermissions() {
        val permissions = if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.TIRAMISU) {
            arrayOf(Manifest.permission.READ_MEDIA_IMAGES)
        } else {
            arrayOf(Manifest.permission.READ_EXTERNAL_STORAGE)
        }
        
        ActivityCompat.requestPermissions(this, permissions, PERMISSION_REQUEST_CODE)
    }
    
    private fun openFileChooser() {
        try {
            val intent = Intent(Intent.ACTION_PICK, MediaStore.Images.Media.EXTERNAL_CONTENT_URI).apply {
                type = "image/*"
                addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
            }
            startActivityForResult(intent, FILE_CHOOSER_REQUEST_CODE)
        } catch (e: Exception) {
            Toast.makeText(this, "Galeri açılamadı", Toast.LENGTH_SHORT).show()
            filePathCallback?.onReceiveValue(null)
            filePathCallback = null
        }
    }
    
    override fun onRequestPermissionsResult(
        requestCode: Int,
        permissions: Array<out String>,
        grantResults: IntArray
    ) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults)
        
        if (requestCode == PERMISSION_REQUEST_CODE) {
            if (grantResults.isNotEmpty() && grantResults[0] == PackageManager.PERMISSION_GRANTED) {
                openFileChooser()
            } else {
                Toast.makeText(this, "Galeri erişimi için izin gerekli", Toast.LENGTH_SHORT).show()
                filePathCallback?.onReceiveValue(null)
                filePathCallback = null
            }
        }
    }
    
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        
        if (requestCode == FILE_CHOOSER_REQUEST_CODE) {
            if (resultCode == RESULT_OK && data != null) {
                val uri = data.data
                filePathCallback?.onReceiveValue(uri?.let { arrayOf(it) })
            } else {
                filePathCallback?.onReceiveValue(null)
            }
            filePathCallback = null
        }
    }
    
    override fun onBackPressed() {
        if (webView.canGoBack()) {
            webView.goBack()
        } else {
            super.onBackPressed()
        }
    }
    
    override fun onPause() {
        bannerAdView?.pause()
        super.onPause()
    }
    
    override fun onResume() {
        super.onResume()
        bannerAdView?.resume()
    }
    
    override fun onDestroy() {
        bannerAdView?.destroy()
        super.onDestroy()
    }
}
