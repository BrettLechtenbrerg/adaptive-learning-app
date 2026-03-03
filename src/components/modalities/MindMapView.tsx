'use client';

import { useEffect, useState } from 'react';
import { LearningContent, MindMapNode } from '@/types/learning';
import { useAnalytics } from '@/context/AnalyticsContext';

interface Props {
  content: LearningContent;
}

interface NodePosition {
  x: number;
  y: number;
  node: MindMapNode;
  parent?: { x: number; y: number };
}

export function MindMapView({ content }: Props) {
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set(['root']));
  const { startTracking, recordInteraction, markCompleted } = useAnalytics();

  useEffect(() => {
    startTracking('mindmap');
  }, [startTracking]);

  const toggleNode = (nodeId: string) => {
    const newExpanded = new Set(expandedNodes);
    if (newExpanded.has(nodeId)) {
      newExpanded.delete(nodeId);
    } else {
      newExpanded.add(nodeId);
    }
    setExpandedNodes(newExpanded);
    recordInteraction('mindmap');

    // Check if all nodes have been explored
    const allNodeIds = getAllNodeIds(content.mindmap);
    if (newExpanded.size >= allNodeIds.length * 0.8) {
      markCompleted('mindmap');
    }
  };

  const getAllNodeIds = (node: MindMapNode): string[] => {
    const ids = [node.id];
    if (node.children) {
      node.children.forEach(child => {
        ids.push(...getAllNodeIds(child));
      });
    }
    return ids;
  };

  const renderNode = (node: MindMapNode, level: number = 0, index: number = 0) => {
    const isExpanded = expandedNodes.has(node.id);
    const hasChildren = node.children && node.children.length > 0;

    const colors = [
      'from-blue-500 to-purple-500',
      'from-green-500 to-teal-500',
      'from-orange-500 to-red-500',
      'from-pink-500 to-rose-500',
      'from-cyan-500 to-blue-500',
    ];

    const colorClass = colors[level % colors.length];

    return (
      <div key={node.id} className="flex flex-col items-center">
        <button
          onClick={() => toggleNode(node.id)}
          className={`
            px-6 py-3 rounded-full font-medium text-white shadow-lg
            bg-gradient-to-r ${colorClass}
            transform transition-all duration-200
            hover:scale-105 hover:shadow-xl
            ${level === 0 ? 'text-xl px-8 py-4' : 'text-sm'}
          `}
        >
          {node.label}
          {hasChildren && (
            <span className="ml-2 opacity-75">
              {isExpanded ? '−' : '+'}
            </span>
          )}
        </button>

        {hasChildren && isExpanded && (
          <div className="mt-4">
            {/* Connector line */}
            <div className="w-0.5 h-4 bg-gray-300 dark:bg-gray-600 mx-auto" />

            {/* Horizontal spread for children */}
            <div className="flex items-start gap-4 relative">
              {/* Horizontal connector */}
              {node.children!.length > 1 && (
                <div
                  className="absolute top-0 h-0.5 bg-gray-300 dark:bg-gray-600"
                  style={{
                    left: '25%',
                    right: '25%',
                  }}
                />
              )}

              {node.children!.map((child, idx) => (
                <div key={child.id} className="flex flex-col items-center">
                  {/* Vertical connector to child */}
                  <div className="w-0.5 h-4 bg-gray-300 dark:bg-gray-600" />
                  {renderNode(child, level + 1, idx)}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-full overflow-x-auto py-8">
      <div className="min-w-max flex justify-center">
        {renderNode(content.mindmap)}
      </div>

      <div className="mt-12 p-6 bg-gray-100 dark:bg-gray-800 rounded-xl max-w-2xl mx-auto">
        <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">
          💡 How to use this mind map
        </h3>
        <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>• Click on nodes to expand/collapse branches</li>
          <li>• Explore all branches to see how concepts connect</li>
          <li>• Use this visual to anchor your understanding</li>
        </ul>
      </div>

      <div className="mt-4 text-center text-sm text-gray-500">
        {expandedNodes.size} / {getAllNodeIds(content.mindmap).length} nodes explored
      </div>
    </div>
  );
}
