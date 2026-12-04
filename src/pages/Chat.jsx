import React, { useState, useEffect } from "react";
import MessageBox from "../components/MessageBox";
import PrevButton from "../components/PrevButton";
import { MoonLoader } from "react-spinners";

const Chat = ({ ingredientList }) => {
  // logic
  const endpoint = process.env.REACT_APP_SERVER_ADDRESS;

  const [value, setValue] = useState("");

  const [messages, setMessages] = useState([]); // chatGPT와 사용자의 대화 메시지 배열
  const [infoMessages, setInfoMessages] = useState([]); // 초기 메시지 배열(system, user)
  const [isInfoLoading, setIsInfoLoading] = useState(true); // 최초 정보 요청시 로딩
  const [isMessageLoading, setIsMessageLoading] = useState(false); // 사용자와 메시지 주고 받을때 로딩

  const handleChange = (event) => {
    const { value } = event.target;
    // console.log("value==>", value);
    setValue(value);
  };

  const sendMessage = async (userMessage) => {
    setIsMessageLoading(true);
    try {
      const response = await fetch(`${endpoint}/message`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userMessage,
          messages: [...infoMessages, ...messages],
        }),
      });

      const result = await response.json();

      // chatGPT의 답변 추가
      const { role, content } = result.data;
      const assistantMessage = { role, content };
      setMessages((prev) => [...prev, assistantMessage]);

      console.log("🚀 ~ sendMessage ~ result:", result);
    } catch (error) {
      console.error(error);
    } finally {
      // try 혹은 error 구문 실행후 실행되는 곳
      setIsMessageLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const userMessage = { role: "user", content: value.trim() };

    //  유저 메시지 추가 UI 업데이트
    setMessages((prev) => [...prev, userMessage]);

    // /message API 호출 (사용자 메시지 전송)
    sendMessage(userMessage);

    setValue(""); // 메시지 전송 후 입력창 초기화
  };

  const sendInfo = async (data) => {
    setIsInfoLoading(true);
    try {
      // 백엔드에 API 요청
      console.log("endpoint==>", endpoint);
      const response = await fetch(`${endpoint}/recipe`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ingredientList: data }),
      });

      // JSON -> 데이터형태인 객체로 변환
      const result = await response.json();

      // 마지막 요소(assistan)가 저거된 배열
      const removeLastDataList = result.data.filter(
        (_, index, array) => array.length - 1 !== index,
      );

      // 초기 메시지 배열에 저장
      setInfoMessages(removeLastDataList);

      // 첫 assistant 답변 메세지 저장
      const { role, content } = result.data[result.data.length - 1];

      setMessages((prev) => [...prev, { role, content }]);

      console.log("🚀 ~ result:", result);
    } catch (error) {
      console.error("Error sending ingredient info:", error);
    } finally {
      setIsInfoLoading(false);
    }
  };

  useEffect(() => {
    // 페이지 진입했을때 딱 한번 실행
    console.log("ingredientList", ingredientList);
    // /recipe API 호출 (초기 세팅)
    sendInfo(ingredientList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // view
  return (
    <div className="relative w-full h-full px-6 pt-10 break-keep overflow-auto">
      {isInfoLoading && (
        // fixed + z-50로 화면 맨 위에 덮기
        <div className="fixed inset-0 z-50 bg-white/70">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <MoonLoader color="#46A195" />
          </div>
        </div>
      )}

      {/* START:뒤로가기 버튼 */}
      <PrevButton />
      {/* END:뒤로가기 버튼 */}
      <div className="h-full flex flex-col">
        {/* START:헤더 영역 */}
        <div className="-mx-6 -mt-10 py-7 bg-chef-green-500">
          <span className="block text-xl text-center text-white">
            맛있는 쉐프
          </span>
        </div>
        {/* END:헤더 영역 */}
        {/* START:채팅 영역 */}
        <div className="overflow-auto">
          <MessageBox messages={messages} isLoading={isMessageLoading} />
        </div>
        {/* END:채팅 영역 */}
        {/* START:메시지 입력 영역 */}
        <div className="mt-auto flex py-5 -mx-2 border-t border-gray-100">
          <form
            id="sendForm"
            className="w-full px-2 h-full"
            onSubmit={handleSubmit}
          >
            <input
              className="w-full text-sm px-3 py-2 h-full block rounded-xl bg-gray-100"
              type="text"
              name="message"
              value={value}
              onChange={handleChange}
            />
          </form>
          <button
            type="submit"
            form="sendForm"
            className="w-10 min-w-10 h-10 inline-block rounded-full bg-chef-green-500 text-none px-2 bg-[url('../public/images/send.svg')] bg-no-repeat bg-center"
          >
            보내기
          </button>
        </div>
        {/* END:메시지 입력 영역 */}
      </div>
    </div>
  );
};

export default Chat;
