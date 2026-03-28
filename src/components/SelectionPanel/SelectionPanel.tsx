import React from 'react';
import { useRecoilValue } from 'recoil';
import { selectedModelIdState, isSelectionPanelVisibleState } from '../../store/store';
import './SelectionPanel.css';

export const SelectionPanel: React.FC = () => {
  const selectedModelId = useRecoilValue(selectedModelIdState);
  const isVisible = useRecoilValue(isSelectionPanelVisibleState);

  if (!isVisible) return null;

  return (
    <div className="selection-panel" data-testid="selection-panel">
      <div className="panel-header">
        <h3>模型详情</h3>
      </div>
      <div className="panel-body">
        <div className="model-info">
          <label>模型ID:</label>
          <span data-testid="selected-model-id">{selectedModelId || '未选择'}</span>
        </div>
        <div className="model-details">
          <label>模型信息:</label>
          <div className="details-content">
            这是一个测试模型的详细信息展示区域。
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectionPanel;