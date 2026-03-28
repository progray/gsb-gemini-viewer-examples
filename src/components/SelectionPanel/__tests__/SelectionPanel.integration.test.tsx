import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { RecoilRoot } from 'recoil';
import { SelectionPanel } from '../SelectionPanel';
import { useViewerSelection } from '../../../lib/hooks/useViewerSelection';
import 'jest-canvas-mock';

// Mock BimViewer
class MockBimViewer {
  private selectedObject: any = null;
  public scene: any;
  public camera: any;
  public renderer: any;

  constructor() {
    this.scene = {
      children: [],
      getObjectById: (id: string | number) => {
        return this.scene.children.find((child: any) => child.id === id);
      }
    };
    this.camera = {};
    this.renderer = {
      domElement: document.createElement('canvas')
    };
  }

  selectObject(object: any) {
    this.selectedObject = object;
    return object;
  }

  clearSelection() {
    this.selectedObject = null;
  }

  simulateClick(modelId: string, modelName: string = 'Test Model') {
    const mockObject = {
      id: modelId,
      name: modelName,
      type: 'Mesh',
      userData: { modelId }
    };
    
    this.scene.children.push(mockObject);
    this.selectObject(mockObject);
    
    return mockObject;
  }

  simulateClickEmpty() {
    this.clearSelection();
  }

  getRenderer() {
    return this.renderer;
  }
}

// Test component that uses the hook
const TestViewerComponent: React.FC<{ viewer: any }> = ({ viewer }) => {
  useViewerSelection({ viewer });
  return <div data-testid="viewer-component" />;
};

describe('SelectionPanel Integration Tests', () => {
  let mockViewer: any;

  beforeEach(() => {
    mockViewer = new MockBimViewer();
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('renders empty state initially', () => {
    render(
      <RecoilRoot>
        <SelectionPanel />
      </RecoilRoot>
    );

    expect(screen.getByText('请在视口中点击选择模型')).toBeInTheDocument();
    expect(screen.queryByTestId('model-id')).not.toBeInTheDocument();
  });

  test('displays model information when a model is selected via viewer', async () => {
    render(
      <RecoilRoot>
        <TestViewerComponent viewer={mockViewer} />
        <SelectionPanel />
      </RecoilRoot>
    );

    // Simulate a click on a model in the viewer
    mockViewer.simulateClick('model-123', 'Building Structure');

    // Wait for the state to update and panel to re-render
    await waitFor(() => {
      expect(screen.getByTestId('model-id')).toHaveTextContent('model-123');
    });

    expect(screen.getByTestId('model-name')).toHaveTextContent('Building Structure');
    expect(screen.getByTestId('model-type')).toHaveTextContent('Mesh');
  });

  test('clears selection when clicking empty space in viewer', async () => {
    render(
      <RecoilRoot>
        <TestViewerComponent viewer={mockViewer} />
        <SelectionPanel />
      </RecoilRoot>
    );

    // First select a model
    mockViewer.simulateClick('model-123');
    await waitFor(() => {
      expect(screen.getByTestId('model-id')).toBeInTheDocument();
    });

    // Then simulate clicking empty space
    mockViewer.simulateClickEmpty();

    // Wait for the panel to return to empty state
    await waitFor(() => {
      expect(screen.getByText('请在视口中点击选择模型')).toBeInTheDocument();
    });

    expect(screen.queryByTestId('model-id')).not.toBeInTheDocument();
  });

  test('updates when selecting different models', async () => {
    render(
      <RecoilRoot>
        <TestViewerComponent viewer={mockViewer} />
        <SelectionPanel />
      </RecoilRoot>
    );

    // Select first model
    mockViewer.simulateClick('model-1', 'First Model');
    await waitFor(() => {
      expect(screen.getByTestId('model-id')).toHaveTextContent('model-1');
    });
    expect(screen.getByTestId('model-name')).toHaveTextContent('First Model');

    // Select second model
    mockViewer.simulateClick('model-2', 'Second Model');
    await waitFor(() => {
      expect(screen.getByTestId('model-id')).toHaveTextContent('model-2');
    });
    expect(screen.getByTestId('model-name')).toHaveTextContent('Second Model');
  });

  test('works with numeric model IDs', async () => {
    render(
      <RecoilRoot>
        <TestViewerComponent viewer={mockViewer} />
        <SelectionPanel />
      </RecoilRoot>
    );

    // Simulate click with numeric ID
    const mockObject = {
      id: 456,
      name: 'Numeric ID Model',
      type: 'Mesh',
      userData: { modelId: 456 }
    };
    
    mockViewer.scene.children.push(mockObject);
    mockViewer.selectObject(mockObject);

    await waitFor(() => {
      expect(screen.getByTestId('model-id')).toHaveTextContent('456');
    });
  });

  test('maintains state consistency between hook and panel', async () => {
    const { rerender } = render(
      <RecoilRoot>
        <TestViewerComponent viewer={mockViewer} />
        <SelectionPanel />
      </RecoilRoot>
    );

    // Select a model
    mockViewer.simulateClick('model-789', 'Consistency Test Model');
    
    await waitFor(() => {
      expect(screen.getByTestId('model-id')).toHaveTextContent('model-789');
    });

    // Rerender to ensure state persists
    rerender(
      <RecoilRoot>
        <TestViewerComponent viewer={mockViewer} />
        <SelectionPanel />
      </RecoilRoot>
    );

    // State should still be there after rerender
    expect(screen.getByTestId('model-id')).toHaveTextContent('model-789');
    expect(screen.getByTestId('model-name')).toHaveTextContent('Consistency Test Model');
  });
});
