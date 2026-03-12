export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-card/50 backdrop-blur mt-12">
      <div className="container mx-auto px-4 py-6">
        <div className="flex justify-center items-center">
          <a
            href="https://sites.google.com/view/mistikhane/gizlilik-politikasi"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300 underline underline-offset-4 hover:underline-offset-8"
          >
            Gizlilik Politikası
          </a>
        </div>
      </div>
    </footer>
  );
}
