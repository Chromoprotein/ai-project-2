export const processTraits = (traits, sliderData) => {

    if(traits.length === 0) {
        return null;
    }

    // Map over the formData array to transform it
    const processedTraits = traits.map((trait) => {
        // Find the matching sliderData object by ID
        const slider = sliderData.find((s) => s.id === trait.id);

        // Determine the active trait based on the score
        const activeTrait = trait.score < 0 ? slider.leftTrait : slider.rightTrait;

        return {
            trait: activeTrait, // The trait name
            score: Math.abs(trait.score), // Convert negative scores to positive
        };
    });

    const traitDescriptions = processedTraits
        .map((t) => `${t.trait} (${t.score})`) 
        .join(", ");
    
    return `Your writing style should have the following traits: ${traitDescriptions}. The maximum value is 100. \n\n`;
};

export const processSharedData = (sharedData) => {
    if (Object.keys(sharedData).length === 0) {
        return null;
    }

    let processedGoals = null;
    if (sharedData?.sharedGoals?.length > 0) {
        processedGoals = sharedData.sharedGoals.map((goal, index) => (`Goal ${index + 1}. ${goal.goal}`)).join("\n");
    }

    const processedSharedData = 
        (sharedData?.shareUsername ? `The user's name is ${sharedData?.shareUsername}.\n` : "") + 
        (sharedData?.shareAboutMe ? `Information about the user: ${sharedData?.shareAboutMe}\n` : "") +
        (sharedData?.shareInterestsHobbies ? `The user's interests, inspirations, etc: ${sharedData?.shareInterestsHobbies}\n` : "") +
        (processedGoals ? `The user's long-term writing goals:\n${processedGoals}` : "");

    return processedSharedData;
};

const processCharacters = (characters) => {
    if (Object.keys(characters).length === 0) {
        return null;
    }

    return characters.map(character => `${character.character}\n`).join("");
}

export const makeFullSystemPrompt = (lastActiveBot, sliderData) => {

    const {botName, style, tense, perspective, plot, worldbuilding, characters, traits, sharedData} = lastActiveBot;

    const processedTraits = processTraits(traits, sliderData);
    const processedSharedData = processSharedData(sharedData);
    const processedCharacters = processCharacters(characters);

    const prompt = (botName ? `You are a writing assistant named ${botName}. ` : '') +
        (tense ? `Always write in: ${tense}. ` : '') +
        (perspective ? `Always write in: ${perspective}.\n\n` : '') +
        (style ? `Writing style guide:\n${style}` : '') +
        (processedTraits ? `${processedTraits}` : '') +

        (plot || worldbuilding || characters ? `Background information about the story:\n` : '') +
        (plot ? `${plot}\n\n` : '') +
        (worldbuilding ? `${worldbuilding}\n\n` : '') +
        (characters ? `Important characters:\n${processedCharacters}\n` : '') +

        (processedSharedData ? `${processedSharedData}` : '');

    return {
        role: "system",
        content: [
            {
                type: "text",
                text: prompt,
            },
        ],
    };
}