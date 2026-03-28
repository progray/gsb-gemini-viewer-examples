import { useSetRecoilState, useRecoilValue } from "recoil";
import { selectedModelIdState, isSelectionPanelVisibleState } from "../store/store";

export const useSelection = () => {
  const setSelectedModelId = useSetRecoilState(selectedModelIdState);
  const setIsSelectionPanelVisible = useSetRecoilState(isSelectionPanelVisibleState);
  const selectedModelId = useRecoilValue(selectedModelIdState);
  const isSelectionPanelVisible = useRecoilValue(isSelectionPanelVisibleState);

  const selectModel = (modelId: string | null) => {
    setSelectedModelId(modelId);
    setIsSelectionPanelVisible(!!modelId);
  };

  const clearSelection = () => {
    setSelectedModelId(null);
    setIsSelectionPanelVisible(false);
  };

  const toggleSelectionPanel = () => {
    setIsSelectionPanelVisible(prev => !prev);
  };

  return {
    selectedModelId,
    isSelectionPanelVisible,
    selectModel,
    clearSelection,
    toggleSelectionPanel,
  };
};

export const useViewportInteraction = () => {
  const { selectModel, clearSelection } = useSelection();

  const handleCanvasClick = (event: any) => {
    // Simulating raycasting to find intersected object
    const intersectedModelId = event.intersectedModelId;
    
    if (intersectedModelId) {
      selectModel(intersectedModelId);
    } else {
      clearSelection();
    }
  };

  return {
    handleCanvasClick,
  };
};