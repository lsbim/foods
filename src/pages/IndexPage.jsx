import { useState, useCallback } from "react";
import FoodComponent from "../components/food/FoodComponent";
import FoodFooterPanel from "../components/food/FoodFooterPanel";
import CharacterSearch from "../layouts/CharacterSearch";
import Footer from "../layouts/Footer";
import { useEscapeKey } from "../hooks/useEscapeKey";

const IndexPage = () => {

    const [target, setTarget] = useState('');
    const [verylike, setVerylike] = useState([]);
    const [like, setLike] = useState([]);
    const [hate, setHate] = useState([]);
    const [soso, setSoso] = useState([]);

    // console.log("target: ", target)

    const handleClosePanel = useCallback(() => setTarget(''), [])
    useEscapeKey(handleClosePanel);

    return (
        <div className="flex justify-center">
            <div className="w-[1200px] relative gap-y-12 flex flex-col">
                <div className="mb-[120px] flex justify-center">
                    <CharacterSearch
                        setTarget={setTarget}
                    />
                </div>
                <FoodComponent
                    target={target}
                    setTarget={setTarget}
                    verylike={verylike}
                    setVerylike={setVerylike}
                    like={like}
                    setLike={setLike}
                    hate={hate}
                    setHate={setHate}
                    soso={soso}
                    setSoso={setSoso}
                />
                <FoodFooterPanel
                    target={target}
                    verylike={verylike}
                    like={like}
                    hate={hate}
                    onClose={handleClosePanel}
                />
                <Footer />
            </div>
        </div>
    );
}

export default IndexPage;