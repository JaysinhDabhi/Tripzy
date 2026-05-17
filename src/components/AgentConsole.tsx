import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTripStore } from '../store/useTripStore';

const AgentConsole: React.FC = () => {
  const { agentLogs } = useTripStore();
  const consoleRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new logs are added
  useEffect(() => {
    if (consoleRef.current) {
      consoleRef.current.scrollTop = consoleRef.current.scrollHeight;
    }
  }, [agentLogs]);

  if (agentLogs.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 w-80 md:w-96 bg-gray-900 rounded-xl shadow-2xl border border-gray-700 overflow-hidden font-mono text-xs text-green-400">
      <div className="bg-gray-800 px-4 py-2 border-b border-gray-700 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-gray-300 font-semibold tracking-wider text-xs">ANTI GRAVITY AGENT</span>
        </div>
      </div>
      
      <div 
        ref={consoleRef}
        className="h-48 overflow-y-auto p-4 space-y-2 custom-scrollbar"
      >
        <AnimatePresence initial={false}>
          {agentLogs.map((log, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex items-start ${
                log.includes('✓') ? 'text-green-300' : 
                log.includes('✕') ? 'text-red-400' : 
                'text-gray-300'
              }`}
            >
              <span className="mr-2 text-gray-500">{'>'}</span>
              <span>{log}</span>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {/* Blinking cursor */}
        <motion.div 
          animate={{ opacity: [1, 0] }} 
          transition={{ repeat: Infinity, duration: 0.8 }}
          className="inline-block w-2 h-4 bg-green-500 mt-1"
        />
      </div>
    </div>
  );
};

export default AgentConsole;
