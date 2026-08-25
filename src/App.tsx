/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Scene from './components/Scene';
import Toolbar from './components/Toolbar';

export default function App() {
  return (
    <div className="w-screen h-screen overflow-hidden relative">
      <Scene />
      <Toolbar />
    </div>
  );
}
