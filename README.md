# Conway’s Game of Life

<p><img src="./docs/stack/csharp.svg" alt="C#" height="32"> <img src="./docs/stack/cplusplus.svg" alt="C++" height="32"> <img src="./docs/stack/typescript.svg" alt="TypeScript" height="32"> <img src="./docs/stack/nodedotjs.svg" alt="Node.js" height="32"> <img src="./docs/stack/javascript.svg" alt="JavaScript" height="32"></p>

How do you compute the next generation of a grid when every cell needs its neighbors? My 2020 coursework explored the problem in C#, C++ and TypeScript. A new interactive JavaScript demo lets you try the rules directly in a browser.

**[Open the interactive board](https://surzo18.github.io/game-of-life-parallel/)** · [Browser source](docs/index.html) · [Rule tests](docs/life.test.cjs)

[![Pulsar after three generations with the simulation controls](docs/board.jpg)](https://surzo18.github.io/game-of-life-parallel/)

*The pulsar returns to its starting shape after three generations.* [Watch the original grid animation](game_of_life.gif).

## Try a pattern

Start with the pulsar and press **Step** three times. The original shape returns. Switch to the glider and step four times to see it move one cell diagonally. Use **Clear** to draw your own pattern.

The browser demo works offline too. Open `docs/index.html` in a browser with `life.js` alongside it. Run the rule checks with `node docs/life.test.cjs`. They cover a still life, an oscillator, a glider, isolation and finite edges.

## Three parallel approaches

| Version | How work is divided | What to look for |
|---|---|---|
| [C#](GoLC%23/GameOfLifeParallel.cs) | Nested `Parallel.For` loops over rows and columns | Which parts of the iteration can the runtime schedule together? |
| [C++](GoLCpp/main.cpp) | One `std::thread` per row | Workers write into separate rows of the temporary board and join before the next generation. |
| [TypeScript](GoLTS/main.ts) | Node.js [worker threads](GoLTS/worker.ts) and `Promise.all` | Each worker receives board data and returns a row. Copying that input has a cost. |

The browser demo runs a single-threaded reference implementation with a separate buffer for the next board. Cells outside the board stay dead. A cell with three live neighbors becomes or stays alive. With two live neighbors it keeps its current state. Otherwise it dies.

## Running the original coursework

These examples use different starting boards. They illustrate scheduling choices. A performance comparison would require the same starting cells, grid size, generation count and output settings.

- **C#** · With the .NET 10 SDK, try `dotnet run --file "GoLC#/GameOfLifeParallel.cs"`.
- **C++** · On Linux with a C++14 compiler, try `g++ -std=c++14 -pthread GoLCpp/main.cpp -o life && ./life`.
- **TypeScript** · From `GoLTS/`, use `npm install --no-save typescript@5 @types/node@22`, then `npx tsc --module commonjs --target es2020 main.ts worker.ts` and `node main.js`. Compile both files so the worker can find `worker.js`.

Stop a continuous console run with Ctrl+C. The rule tests above cover the browser version only.

## Author and license

[Adrián Mindek](https://github.com/surzo18) · Free for non-commercial use only.
