import React from 'react';
import { useRecoilValue } from 'recoil';
import { selectedModelIdState, selectedModelInfoState } from '../../store/store';
import './SelectionPanel.css';

export const SelectionPanel: React.FC = () => {
  const selectedModelId = useRecoilValue(selectedModelIdState);
  const selectedModelInfo = useRecoilValue(selectedModelInfoState);

  if (!selectedModelId) {
    return (
      <div className="selection-panel selection-panel--empty">
        <h3>选中详情</h3>
        <p className="selection-panel__empty-text">请在视口中点击选择模型</p>
      </div>
    );
  }

  return (
    <div className="selection-panel">
      <h3>选中详情</h3>
      <div className="selection-panel__content">
        <div className="selection-panel__item">
          <span className="selection-panel__label">模型 ID:</span>
          <span className="selection-panel__value" data-testid="model-id">{selectedModelId}</span>
        </div>
        <div className="selection-panel__item">
          <span className="selection-panel__label">模型名称:</span>
          <span className="selection-panel__value" data-testid="model-name">{selectedModelInfo?.name || '未命名'}</span>
        </div>
        <div className="selection-panel__item">
          <span className="selection-panel__label">模型类型:</span>
          <span className="selection-panel__value" data-testid="model-type">{selectedModelInfo?.type || '未知'}</span>
        </div>
        {selectedModelInfo?.userData && (
          <div className="selection-panel__item">
            <span className="selection-panel__label">用户数据:</span>
            <pre className="selection-panel__user-data" data-testid="model-userdata">
              {JSON.stringify(selectedModelInfo.userData, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default SelectionPanel;