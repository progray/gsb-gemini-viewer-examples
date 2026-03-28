import { useEffect, useRef, useCallback } from 'react';
import { useSetRecoilState } from 'recoil';
import { selectedModelIdState, selectedModelInfoState } from '../../store/store';

export interface UseViewerSelectionOptions {
  viewer?: any;
  onSelectionChange?: (modelId: string | number | null, modelInfo: any) => void;
}

export function useViewerSelection(options: UseViewerSelectionOptions = {}) {
  const { viewer, onSelectionChange } = options;
  const setSelectedModelId = useSetRecoilState(selectedModelIdState);
  const setSelectedModelInfo = useSetRecoilState(selectedModelInfoState);
  const selectionHandlerRef = useRef<Function | null>(null);

  const handleSelection = useCallback((selectedObject: any) => {
    if (selectedObject) {
      const modelId = selectedObject.userData?.modelId || selectedObject.id;
      const modelInfo = {
        id: modelId,
        name: selectedObject.name || `Model_${modelId}`,
        type: selectedObject.type,
        userData: selectedObject.userData,
      };
      
      setSelectedModelId(modelId);
      setSelectedModelInfo(modelInfo);
      
      if (onSelectionChange) {
        onSelectionChange(modelId, modelInfo);
      }
    } else {
      setSelectedModelId(null);
      setSelectedModelInfo(null);
      
      if (onSelectionChange) {
        onSelectionChange(null, null);
      }
    }
  }, [setSelectedModelId, setSelectedModelInfo, onSelectionChange]);

  useEffect(() => {
    if (!viewer) {
      return;
    }

    const originalSelectObject = viewer.selectObject;
    if (originalSelectObject && !selectionHandlerRef.current) {
      selectionHandlerRef.current = function(this: any, object: any, ...args: any[]) {
        const result = originalSelectObject.call(this, object, ...args);
        handleSelection(object);
        return result;
      };
      
      viewer.selectObject = selectionHandlerRef.current;
    }

    const originalClearSelection = viewer.clearSelection;
    if (originalClearSelection) {
      const originalClearSelectionWrapper = function(this: any, ...args: any[]) {
        const result = originalClearSelection.call(this, ...args);
        handleSelection(undefined);
        return result;
      };
      
      viewer.clearSelection = originalClearSelectionWrapper;
    }

    return () => {
      if (selectionHandlerRef.current && viewer) {
        viewer.selectObject = originalSelectObject;
        viewer.clearSelection = originalClearSelection;
        selectionHandlerRef.current = null;
      }
    };
  }, [viewer, handleSelection]);

  const clearSelection = useCallback(() => {
    if (viewer) {
      viewer.clearSelection();
    }
  }, [viewer]);

  const selectModel = useCallback((modelId: string | number) => {
    if (viewer && viewer.scene) {
      const object = viewer.scene.getObjectById(modelId);
      if (object) {
        viewer.selectObject(object);
      }
    }
  }, [viewer]);

  return {
    clearSelection,
    selectModel,
  };
}