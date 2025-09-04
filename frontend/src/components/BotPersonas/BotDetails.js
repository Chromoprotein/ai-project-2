import sliderData from "../../shared/botTraitData";

export default function BotDetails({bot}) {
    return (
        <>
            <div className="botTraits">
                {bot.traits ? bot.traits.map(botTrait => {
                    // Find the current score for this slider's ID
                    const sliderTrait = sliderData?.find((trait) => trait.id === botTrait.id);

                    let displayTrait;

                    if(botTrait.score < 0) {
                        displayTrait = sliderTrait.leftTrait;
                    } else {
                        displayTrait = sliderTrait.rightTrait;
                    }

                    return <div className="labelBubble">
                                <span>{displayTrait} ({Math.abs(botTrait.score)})</span>
                            </div>
                }) : <span  className="italic">No traits added</span>}
            </div>

            <p>
                <span className="smallLabel">Perspective: </span>
                {bot.perspective ? bot.perspective : <span className="italic">No perspective added</span>}
            </p>

            <p>
                <span className="smallLabel">Tense: </span>
                {bot.tense ? bot.tense : <span className="italic">No tense added</span>}
            </p>

            <p>
                <span className="smallLabel">Style: </span>
                {bot.style ? bot.style : <span className="italic">No style added</span>}
            </p>

            <p>
                <span className="smallLabel">Worldbuilding: </span>
                {bot.worldbuilding ? bot.worldbuilding : <span className="italic">No Worldbuilding added</span>}
            </p>

            <p>
                <span className="smallLabel">Plot: </span>
                {bot.plot ? bot.plot : <span className="italic">No plot added</span>}
            </p>

            <p>
                <span className="smallLabel">Characters: </span>
                {bot.characters ? bot.characters.map(character => <p>{character.character}</p>) 
                : <span  className="italic">No characters added</span>}
            </p>
        </>
    );
};