

import { Progress } from "antd";

export default function ProgressBar({
  percent,
  strokeColor = "#f59e0b",
  trailColor = "#ede9fe",
  height = 8,
  type = "line",
  size = 120
}) {
  return (
    <div className= {type === 'circle'?'rounded-full ':''}>
 <Progress
      percent={percent}
      showInfo={true}
      type={type}
      strokeColor={strokeColor}
      trailColor={trailColor}
      strokeWidth={height}
      size={type=== 'circle'?size:undefined}
    />
    </div>
   
  );
}

