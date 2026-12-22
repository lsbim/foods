import { useEffect } from 'react';

export const useEscapeKey = (onEscape) => {
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key !== 'Escape' || e.isComposing) return;
            // input 입력 중일 시
            // if (e.target instanceof HTMLInputElement) return;

            onEscape();

            // 포커스 남지않도록 해제
            if (document.activeElement instanceof HTMLElement) {
                document.activeElement.blur();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [onEscape]);
};