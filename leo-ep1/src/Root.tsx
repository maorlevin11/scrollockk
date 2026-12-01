import React from "react";
import { Composition } from "remotion";
import { LeoEp1, DURATION, FPS } from "./LeoEp1";

export const Root: React.FC = () => (
  <Composition id="LeoEp1" component={LeoEp1} durationInFrames={DURATION} fps={FPS} width={1080} height={1920} />
);
