import { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels';

const ResizeHandle = () => (
    <PanelResizeHandle className="flex flex-col justify-center items-center bg-dev-border w-2 hover:bg-dev-accent/50 transition-colors mx-1 rounded-sm cursor-col-resize">
      <div className="h-4 w-1 bg-slate-500 rounded-full" />
    </PanelResizeHandle>
);

const ResizeHandleHorizontal = () => (
    <PanelResizeHandle className="flex justify-center items-center bg-dev-border h-2 hover:bg-dev-accent/50 transition-colors my-1 rounded-sm cursor-row-resize">
      <div className="w-4 h-1 bg-slate-500 rounded-full" />
    </PanelResizeHandle>
);

const SandboxIDE = () => {
  const [html, setHtml] = useState('<h1>Hello DevScope!</h1>\n<p>Start coding...</p>');
  const [css, setCss] = useState('h1 {\n  color: #38BDF8;\n}\nbody {\n  font-family: sans-serif;\n}');
  const [js, setJs] = useState('console.log("Ready");');

  const srcDoc = `
    <html>
      <head>
        <style>${css}</style>
      </head>
      <body>
        ${html}
        <script>${js}</script>
      </body>
    </html>
  `;

  return (
    <div className="h-full w-full bg-dev-bg pb-2">
        <PanelGroup direction="vertical">
            <Panel defaultSize={50} minSize={20}>
                <PanelGroup direction="horizontal">
                    <Panel minSize={15}>
                        <div className="h-full bg-dev-surface rounded-xl overflow-hidden shadow-lg border border-dev-border flex flex-col">
                            <div className="bg-slate-800 px-4 py-2 border-b border-dev-border font-mono text-sm font-semibold text-orange-400">index.html</div>
                            <div className="flex-1">
                                <Editor height="100%" defaultLanguage="html" theme="vs-dark" value={html} onChange={setHtml} options={{ minimap: { enabled: false }, fontSize: 13 }} />
                            </div>
                        </div>
                    </Panel>
                    <ResizeHandle />
                    <Panel minSize={15}>
                        <div className="h-full bg-dev-surface rounded-xl overflow-hidden shadow-lg border border-dev-border flex flex-col">
                            <div className="bg-slate-800 px-4 py-2 border-b border-dev-border font-mono text-sm font-semibold text-blue-400">styles.css</div>
                            <div className="flex-1">
                                <Editor height="100%" defaultLanguage="css" theme="vs-dark" value={css} onChange={setCss} options={{ minimap: { enabled: false }, fontSize: 13 }} />
                            </div>
                        </div>
                    </Panel>
                    <ResizeHandle />
                    <Panel minSize={15}>
                         <div className="h-full bg-dev-surface rounded-xl overflow-hidden shadow-lg border border-dev-border flex flex-col">
                            <div className="bg-slate-800 px-4 py-2 border-b border-dev-border font-mono text-sm font-semibold text-yellow-400">script.js</div>
                            <div className="flex-1">
                                <Editor height="100%" defaultLanguage="javascript" theme="vs-dark" value={js} onChange={setJs} options={{ minimap: { enabled: false }, fontSize: 13 }} />
                            </div>
                        </div>
                    </Panel>
                </PanelGroup>
            </Panel>
            
            <ResizeHandleHorizontal />
            
            <Panel defaultSize={50} minSize={20}>
                <div className="h-full bg-white rounded-xl overflow-hidden border-2 border-dev-border shadow-inner relative">
                    <iframe
                        srcDoc={srcDoc}
                        title="output"
                        sandbox="allow-scripts"
                        width="100%"
                        height="100%"
                        className="border-none w-full h-full"
                    />
                </div>
            </Panel>
        </PanelGroup>
    </div>
  );
};

export default SandboxIDE;
