import React, { memo } from "react";

interface Comp2Props {
  func: () => void;
}

const Comp2: React.FC<Comp2Props> = ({ func }) => {
  console.log("🚀 ~ Comp2 ~ func:", func);
  console.log("component two");
  func();

  return <div>Comp2</div>;
};

export default memo(Comp2); // HOC  =>   HOF  => map  , filter,
