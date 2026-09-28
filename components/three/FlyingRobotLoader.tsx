"use client";

import dynamic from "next/dynamic";

const FlyingRobot = dynamic(() => import("./FlyingRobot"), { ssr: false });

export default FlyingRobot;
