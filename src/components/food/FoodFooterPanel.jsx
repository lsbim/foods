import { AnimatePresence, motion } from 'motion/react';
import React from 'react';
import { imagePath } from '../../constants/path';
import { charInfo } from '../../data/i18n/charInfo';
import { useLanguage } from '../../util/langUtils';
import { foodListHeaderColor } from '../../styles/commonStyle';
import { useTranslation } from 'react-i18next';

const FoodFooterPanel = ({
    target,
    verylike,
    like,
    hate,
    onClose,
}) => {
    const { foodGradeMap } = useLanguage();

    const isCharacter = target ? Object.hasOwn(charInfo, target) : false;
    const { i18n } = useTranslation();
    const closeLabel = i18n.language === 'ko' ? '닫기' : 'Close';

    const panelConfig = {
        verylike: {
            data: verylike,
            label: 'verylike'
        },
        like: {
            data: like,
            label: 'like'
        },
        hate: {
            data: hate,
            label: 'hate'
        },
    }

    return (
        <AnimatePresence mode="wait">
            {target && isCharacter && (
                <motion.div
                    key={target}
                    className="fixed h-[150px] lg:h-[100px] w-[max(310px,50%)] lg:w-[80%] mx-auto bottom-4 left-0 right-0 rounded-3xl shadow-xl bg-white/85 backdrop-blur-sm p-4 overflow-hidden flex items-center justify-center"
                    initial={{ opacity: 0, x: -24 }} // 처음 나타날 때 시작하는 값(투명도, 위치 등)
                    animate={{ opacity: 1, x: 0 }} // 마운트된 뒤 도달해야 할 값
                    exit={{ opacity: 0, x: 24 }} // 언마운트 직전 행해야 할 값
                    transition={{ duration: 0.25, ease: 'easeOut' }} // 애니메이션 방식
                >
                    {/* 닫기 버튼 */}
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label={closeLabel}
                        title={closeLabel}
                        className="absolute top-1.5 right-1.5 z-40 flex items-center justify-center w-8 h-8 rounded-3xl text-gray-500 hover:text-black hover:bg-gray-200 cursor-pointer"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="w-5 h-5"
                            aria-hidden="true"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                        </svg>
                    </button>

                    <div className="flex flex-col lg:flex-row lg:gap-x-4 gap-y-1">
                        {Object.entries(panelConfig).map(([grade, item]) => (
                            <div
                                key={`panel_${grade}`}
                                className="relative flex gap-[2px]">
                                {[...item.data].sort((a, b) => foodGradeMap[b] - foodGradeMap[a]).map(data => {

                                    const plateColor = foodListHeaderColor(foodGradeMap[data]);

                                    return (
                                        <div
                                            key={`panel_${data}`}
                                            className="relative lg:w-14 w-10 overflow-hidden">
                                            {/* 음식 */}
                                            <img
                                                src={imagePath('food', data)}
                                                className={`w-full h-auto aspect-square object-contain relative z-20`}
                                            />
                                            {/* 호불호 아이콘 */}
                                            <img
                                                src={imagePath('icon', item.label)}
                                                className="absolute sm:top-[-2px] sm:right-[-2px] top-[-2px] right-[-2px] lg:w-6 w-4 rotate-[18deg] z-30"
                                            />
                                            {/* 접시 */}
                                            <div className={`absolute left-0 bottom-0 w-full h-3/5 rounded-lg ${plateColor}`}
                                            />
                                        </div>
                                    )
                                })}
                            </div>
                        ))}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default React.memo(FoodFooterPanel)