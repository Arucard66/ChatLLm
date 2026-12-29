'use client'
import {useEffect, useRef, useState} from "react";
import {useCommonContext} from "~/context/common-context";
import Link from "next/link";
import {getLinkHref} from "~/utils/buildLink";
import TextCardItem from "~/components/TextCardItem";
import Markdown from "react-markdown";
import remarkGfm from 'remark-gfm';
import {
  SITE_PLANNER_BUTTON,
  SITE_PLANNER_EXAMPLES,
  SITE_PLANNER_PLACEHOLDER
} from "~/configs/site";

const ChatPlanner = ({
                       locale,
                       resultInfoListInit
                     }) => {
  const [resultInfoList] = useState(resultInfoListInit);

  const {
    setShowLoadingModal,
    userData,
    setShowLoginModal,
    setToastText,
    setShowToastModal
  } = useCommonContext();

  const useCustomEffect = (effect, deps) => {
    const isInitialMount = useRef(true);
    useEffect(() => {
      if (process.env.NODE_ENV === 'production' || isInitialMount.current) {
        isInitialMount.current = false;
        return effect();
      }
    }, deps);
  };

  useCustomEffect(() => {
    setShowLoadingModal(false);
    getLocalStorage();
    return () => {
    }
  }, []);

  const [textStr, setTextStr] = useState('');
  const [resStr, setResStr] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const generateTextStream = async () => {
    const inputText = textStr.trim();
    if (!inputText) {
      return;
    }
    if (inputText.length < 10) {
      setToastText("Please add a little more detail (at least 10 characters).");
      setShowToastModal(true);
      return;
    }
    if (process.env.NEXT_PUBLIC_CHECK_GOOGLE_LOGIN != '0' && !userData) {
      setShowLoginModal(true);
      setLocalStorage();
      return;
    }
    const requestData = {
      textStr: inputText,
      user_id: userData?.user_id
    }
    setShowLoadingModal(true);
    setIsGenerating(true);
    const response = await fetch(`/api/chat/generateTextStream`, {
      method: 'POST',
      body: JSON.stringify(requestData)
    });
    setShowLoadingModal(false);
    setResStr("");
    if (process.env.NEXT_PUBLIC_CHECK_GOOGLE_LOGIN != '0' && response.status === 401) {
      setIsGenerating(false);
      setShowLoginModal(true);
      setLocalStorage();
      return;
    }
    if (response.status === 429) {
      setIsGenerating(false);
      setToastText("Requested too frequently!");
      setShowToastModal(true);
      return;
    }
    if (!response.ok || !response.body) {
      let errorText = '';
      try {
        errorText = await response.text();
      } catch (e) {
        errorText = '';
      }
      setIsGenerating(false);
      setResStr(`Sorry, the AI planner is temporarily unavailable. Please try again in a moment.${errorText ? ` (${errorText.slice(0, 160)})` : ''}`);
      return;
    }
    const data = response.body;
    const reader = data.getReader()
    const decoder = new TextDecoder('utf-8')
    let done = false
    let currentRes = '';
    while (!done) {
      const { value, done: readerDone } = await reader.read();
      if (value) {
        const char = decoder.decode(value, {stream: true});
        if (char) {
          currentRes += char;
          setResStr(currentRes);
          scrollToBottom();
        }
      }
      done = readerDone;
    }
    setIsGenerating(false);
    valueRef.current = currentRes;
    if (currentRes) {
      saveChatText(currentRes);
    }
  }

  const valueRef = useRef(resStr);

  const saveChatText = async (outputText) => {
    const requestData = {
      input_text: textStr.trim(),
      output_text: outputText,
      user_id: userData?.user_id
    }
    try {
      const response = await fetch(`/api/chat/saveText`, {
        method: 'POST',
        body: JSON.stringify(requestData)
      });
      const data = await response.json();
      console.log(data);
    } catch (e) {
      console.log(e);
    }
  }

  const textareaRef = useRef(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const scrollToBottom = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.scrollTop = textarea.scrollHeight;
    }
  };

  const setLocalStorage = () => {
    localStorage.setItem('textStr', textStr);
  }

  const getLocalStorage = () => {
    const textStr = localStorage.getItem('textStr');
    if (textStr) {
      setTextStr(textStr);
      localStorage.removeItem('textStr');
    }
  }

  const fillExample = (example: string) => {
    setTextStr(example);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }

  return (
    <div className="w-full">
      <div className="w-[94%] md:w-[88%] max-w-4xl mx-auto">
        <div
          className="mx-auto rounded-tl-[30px] rounded-tr-[30px] border-[12px] border-[#c9bfbf1f] object-fill">
          <div className="relative shadow-lg">
            <div className="overflow-hidden focus-within:ring-1 rounded-tl-[20px] rounded-tr-[20px] bg-white">
              <textarea
                ref={inputRef}
                rows={5}
                className="custom-textarea block w-full focus:outline-none focus:border-transparent resize-none border-0 text-gray-900 placeholder:text-gray-400 focus:ring-0 text-base md:text-lg p-4 bg-white"
                placeholder={SITE_PLANNER_PLACEHOLDER}
                maxLength={1000}
                minLength={10}
                value={textStr}
                onChange={(e) => {
                  setTextStr(e.target.value);
                }}
              ></textarea>
            </div>
            <div className="inset-x-px bottom-1 bg-white rounded-b-[20px]">
              <div className="flex flex-col items-center gap-3 border-t border-gray-200 px-3 py-3">
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                    Try an example:
                  </span>
                  {
                    SITE_PLANNER_EXAMPLES.map((example) => {
                      return (
                        <button
                          key={example}
                          type="button"
                          onClick={() => fillExample(example)}
                          className="max-w-full rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-left text-xs md:text-sm text-emerald-900 hover:bg-emerald-100 transition-colors"
                        >
                          {example}
                        </button>
                      )
                    })
                  }
                </div>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => generateTextStream()}
                    className="w-full inline-flex justify-center items-center rounded-md bg-emerald-700 hover:bg-emerald-800 px-6 py-2.5 text-base font-semibold text-white shadow-sm transition-colors">
                    {SITE_PLANNER_BUTTON}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-[90%] mx-auto flex justify-start items-center mt-4">
        <div className="text-gray-500 text-sm md:text-base">$0 startup only. Plans are tailored to your age, weekly hours, device and current skills.</div>
      </div>
      <div className="w-[90%] mx-auto flex justify-start items-center mb-2 mt-1">
        <div className="text-gray-500 text-sm md:text-base">Under 18? Payment and platform accounts must be set up with a parent or guardian. Never share personal or bank details.</div>
      </div>

      <div>
        <div className="flex justify-center items-start mt-6">
          <div className="text-[#7c8aaa] text-2xl md:text-3xl ">Your AI Side-Hustle Plan</div>
        </div>
        <div className="w-[90%] mx-auto mt-2 border-[12px] border-[#c9bfbf1f] object-fill">
          <div className="relative shadow-lg">
            <div className="overflow-hidden focus-within:ring-1 p-2 bg-white rounded-lg">
              <div className="prose w-full max-w-5xl mx-auto text-gray-300 div-markdown-color min-h-64 max-h-96 overflow-y-auto"
                   ref={textareaRef}>
                {
                  resStr ?
                    <Markdown remarkPlugins={[remarkGfm]}>
                      {resStr}
                    </Markdown>
                    :
                    <p className="text-gray-400 text-base not-prose">
                      {isGenerating ? 'Building your personalized $0 plan...' : 'Describe your age, weekly hours, device and skills above, then click “Get My AI Plan”.'}
                    </p>
                }
              </div>
            </div>
          </div>
        </div>
      </div>

      {
        resultInfoList?.length > 0 ?
          <div className={"w-[85%] md:w-[90%] mx-auto mb-10 mt-8"}>
            <div className={"flex justify-center items-start mb-8"}>
              <h2 className="text-gray-900 text-3xl font-bold">Recent AI Side-Hustle Plans</h2>
            </div>
            <div className={"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10"}>
              {
                resultInfoList.map((item, index) => {
                  return (
                    <TextCardItem
                      key={item.input_text + index + item.uid}
                      locale={locale}
                      item={item}
                    />
                  )
                })
              }
            </div>
          </div>
          : null
      }

      {
        resultInfoList?.length > 0 ?
          <div className={"px-4 mb-20"}>
            <Link
              href={getLinkHref(locale, process.env.NEXT_PUBLIC_DISCOVER_NAME)}
              onClick={() => setShowLoadingModal(true)}
              className={"flex justify-center items-center text-xl text-red-400 hover:text-blue-600"}>
              Explore more {'>>'}
            </Link>
          </div>
          : null
      }
    </div>
  );
}

export default ChatPlanner;
