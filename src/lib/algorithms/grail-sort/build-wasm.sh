#!/bin/sh
set -eu
cd "$(dirname "$0")"
clang++ --target=wasm32-unknown-unknown -O2 -w -nostdlib -fno-exceptions -fno-rtti -ffunction-sections -fdata-sections grail_wasm.cpp -Wl,--no-entry -Wl,--export=grail_sort -Wl,--export=grail_sort_raw -Wl,--export=__heap_base -Wl,--export-memory -Wl,--initial-memory=2097152 -Wl,--max-memory=16777216 -Wl,--gc-sections -o grail.wasm
