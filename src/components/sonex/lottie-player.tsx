import { DotLottieReact, setWasmUrl, type DotLottieReactProps } from "@lottiefiles/dotlottie-react";
// Serve the renderer's WebAssembly from our own bundle instead of the player's default public CDN.
// The deep relative path is used because the package does not export the .wasm file; it keeps the
// binary in lockstep with the installed player version.
import wasmUrl from "../../../node_modules/@lottiefiles/dotlottie-web/dist/dotlottie-player.wasm?url";

setWasmUrl(wasmUrl);

export default function LottiePlayer(props: DotLottieReactProps) {
  return <DotLottieReact {...props} />;
}
