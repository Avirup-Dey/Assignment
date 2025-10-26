import { useState } from 'react'
import WidgetContainer from "./components/WidgetContainer";


function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex items-center justify-center p-10">
      <div className="grid grid-cols-2 w-full max-w-6xl">
        <div></div>
        <div className="space-y-6">
          <WidgetContainer />
        </div>
      </div>
    </div>
  );
}

export default App;
