import { useEffect, useCallback, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import {
  getNetworkStatus,
  addNetworkListeners,
  getPendingActions,
  removePendingAction,
  incrementRetryCount,
  shouldRetryAction,
  type PendingAction,
} from '@/lib/offlineDetection';
import { toast } from 'sonner';

export function useOfflineSync() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const [isSyncing, setIsSyncing] = useState(false);
  const [pendingCount, setPendingCount] = useState(0);

  const syncPendingActions = useCallback(async () => {
    if (!actor || isSyncing) return;

    const actions = getPendingActions();
    if (actions.length === 0) return;

    console.log('🔄 Starting offline sync...', actions.length, 'pending actions');
    setIsSyncing(true);
    setPendingCount(actions.length);

    let successCount = 0;
    let failCount = 0;

    for (const action of actions) {
      if (!shouldRetryAction(action)) {
        console.warn('⚠️ Max retries reached for action:', action.id);
        removePendingAction(action.id);
        failCount++;
        continue;
      }

      try {
        console.log('🔄 Syncing action:', action.type, action.id);
        
        // Process different action types
        switch (action.type) {
          case 'saveReading':
            await actor.saveReading(action.data.id, action.data.reading);
            break;
          case 'saveTarotReading':
            await actor.saveTarotReading(action.data.id, action.data.reading);
            break;
          case 'saveDreamInterpretation':
            await actor.saveDreamInterpretation(action.data.id, action.data.dream);
            break;
          case 'saveNumerologyResult':
            await actor.saveNumerologyResult(action.data.id, action.data.result);
            break;
          case 'saveGameProgress':
            await actor.saveGameProgress(action.data.userId, action.data.progress);
            break;
          case 'saveGardenState':
            await actor.saveGardenState(action.data.userId, action.data.state);
            break;
          case 'saveMeditationSession':
            await actor.saveMeditationSession(action.data.userId, action.data.session);
            break;
          case 'saveLightRitual':
            await actor.saveLightRitual(action.data.userId, action.data.ritual);
            break;
          case 'saveMoonPhase':
            await actor.saveMoonPhase(action.data.userId, action.data.phase);
            break;
          case 'saveExplorationZone':
            await actor.saveExplorationZone(action.data.userId, action.data.zone);
            break;
          default:
            console.warn('Unknown action type:', action.type);
        }

        removePendingAction(action.id);
        successCount++;
        console.log('✅ Action synced successfully:', action.id);
      } catch (error) {
        console.error('❌ Failed to sync action:', action.id, error);
        incrementRetryCount(action.id);
        failCount++;
      }
    }

    setIsSyncing(false);
    setPendingCount(0);

    // Invalidate queries after sync
    if (successCount > 0) {
      queryClient.invalidateQueries();
      toast.success(`${successCount} işlem senkronize edildi`, {
        description: 'Verileriniz başarıyla kaydedildi',
      });
    }

    if (failCount > 0) {
      toast.error(`${failCount} işlem senkronize edilemedi`, {
        description: 'Lütfen internet bağlantınızı kontrol edin',
      });
    }

    console.log('✨ Sync complete:', successCount, 'success,', failCount, 'failed');
  }, [actor, isSyncing, queryClient]);

  useEffect(() => {
    const handleOnline = () => {
      console.log('🌐 Network online - starting sync...');
      setTimeout(() => syncPendingActions(), 1000);
    };

    const handleOffline = () => {
      console.log('📴 Network offline - queuing actions for later sync');
    };

    const cleanup = addNetworkListeners(handleOnline, handleOffline);

    // Check for pending actions on mount
    const status = getNetworkStatus();
    if (status.isOnline) {
      const actions = getPendingActions();
      if (actions.length > 0) {
        console.log('📋 Found pending actions on mount, syncing...');
        setTimeout(() => syncPendingActions(), 2000);
      }
    }

    return cleanup;
  }, [syncPendingActions]);

  return {
    isSyncing,
    pendingCount,
    syncNow: syncPendingActions,
  };
}

