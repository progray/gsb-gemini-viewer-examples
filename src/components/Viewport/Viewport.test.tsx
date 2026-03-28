import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { RecoilRoot, useRecoilValue, useSetRecoilState } from 'recoil';
import { Viewport } from './Viewport';
import { SelectionPanel } from '../SelectionPanel/SelectionPanel';
import { selectedModelIdState, isSelectionPanelVisibleState } from '../../store/store';

// Mock jest-canvas-mock
import 'jest-canvas-mock';

// Create a test component that provides access to Recoil state
const TestWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <RecoilRoot>{children}</RecoilRoot>;
};

describe('Viewport Interaction Integration Test', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should update Recoil state and show SelectionPanel when canvas is clicked', async () => {
    // Track state changes
    let selectedModelId = null;
    let isPanelVisible = false;

    // Create a component that monitors Recoil state
    const StateMonitor: React.FC = () => {
      selectedModelId = useRecoilValue(selectedModelIdState);
      isPanelVisible = useRecoilValue(isSelectionPanelVisibleState);
      return null;
    };

    // Render all components
    render(
      <TestWrapper>
        <Viewport data-testid="viewport-container" />
        <SelectionPanel />
        <StateMonitor />
      </TestWrapper>
    );

    // Verify initial state
    expect(screen.queryByTestId('selection-panel')).toBeNull();
    expect(selectedModelId).toBeNull();
    expect(isPanelVisible).toBe(false);

    // Get the canvas element
    const canvas = screen.getByTestId('viewport-canvas');
    
    // Simulate click on canvas with a mock intersected model
    await act(async () => {
      fireEvent.click(canvas, {
        clientX: 100,
        clientY: 100,
        // In a real implementation, this would be populated by raycasting
        // For testing, we'll simulate it being passed to the event handler
        intersectedModelId: 'test-model-123'
      });
      
      // Wait for state updates
      await new Promise(resolve => setTimeout(resolve, 0));
    });

    // Verify state was updated
    expect(selectedModelId).toBe('test-model-123');
    expect(isPanelVisible).toBe(true);

    // Verify SelectionPanel becomes visible
    const selectionPanel = await screen.findByTestId('selection-panel');
    expect(selectionPanel).toBeInTheDocument();

    // Verify the selected model ID is displayed correctly
    const selectedModelIdElement = screen.getByTestId('selected-model-id');
    expect(selectedModelIdElement).toHaveTextContent('test-model-123');
  });

  test('should render Viewport with canvas element', () => {
    render(
      <TestWrapper>
        <Viewport data-testid="viewport-container" />
      </TestWrapper>
    );

    // Verify canvas is rendered
    const canvas = screen.getByTestId('viewport-canvas');
    expect(canvas).toBeInTheDocument();
    expect(canvas.tagName).toBe('CANVAS');
  });

  test('should have correct class names for styling', () => {
    render(
      <TestWrapper>
        <Viewport data-testid="viewport-container" className="custom-class" />
      </TestWrapper>
    );

    const viewportContainer = screen.getByTestId('viewport-container');
    const canvas = screen.getByTestId('viewport-canvas');

    expect(viewportContainer).toHaveClass('viewport-container');
    expect(viewportContainer).toHaveClass('custom-class');
    expect(canvas).toHaveClass('viewport-canvas');
  });
});