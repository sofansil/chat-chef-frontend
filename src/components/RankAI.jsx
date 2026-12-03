import React from "react";
import { useState, useEffect } from "react";

const RankAI = () => {
  // logic

  const initialAgentList = [
    { id: 1, name: "Codex", company: "OpenAI", rank: 1 },
    { id: 2, name: "Claude Code", company: "Anthropic", rank: 2 },
    { id: 3, name: "Antigravity", company: "Google", rank: 3 },
    { id: 4, name: "Pickle", company: "Pickle", rank: 4 },
  ];

  const [agentList, setAgentList] = useState(initialAgentList);

  /**
   * useEffect: 컴포넌트가 랜더링 된 이후에 혹은  state의 변경을 감지하여 실행하게 도와주는 함수
   */

  // useEffect(() => {
  //   // 1. dependancy list의 state 변경이 일어날때마다 실행
  //   console.log("Agent list has been updated:", agentList);
  // }, [agentList]);

  useEffect(() => {
    // 2. 처음 랜더링 될 때 딱 한번 실행
    console.log("Component has been mounted");
    setAgentList(initialAgentList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // useEffect(() => {
  //   // 3. 언마운트 될 때 실행
  //   return () => {
  //     console.log("Component will be unmounted");
  //   };
  // }, []);

  //view
  return (
    <div>
      <h2>요즘 핫한 AI 에이전트 모음</h2>
      {agentList.map((agent) => (
        <div
          key={agent.id}
          className="border border-red-400 p-1 m-1 inline-block bg-amber-200"
        >
          <h4>
            {agent.name} - {agent.rank}위
          </h4>
          <p>개발사: {agent.company}</p>
        </div>
      ))}
    </div>
  );
};

export default RankAI;
