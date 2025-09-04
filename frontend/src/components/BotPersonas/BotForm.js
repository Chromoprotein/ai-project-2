import ReactSlider from "react-slider";
import { FaChevronDown } from "react-icons/fa";
import { FaChevronUp } from "react-icons/fa";
import axiosInstance from "../../utils/axiosInstance";
import { useState } from "react";
import sliderData from "../../shared/botTraitData";
import { FaSave } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import { RiCollapseDiagonal2Line } from "react-icons/ri";
import IconButton from "../Reusables/IconButton";
import { useDeleteWarning } from "../Reusables/useDeleteWarning";
import CustomSelect from "../Reusables/CustomSelect";
import { ProfileField } from "../Reusables/ProfileField";
import DynamicTextareas from "../Reusables/DynamicTextareaList";
import ClickableCheckbox from "../Reusables/ClickableCheckbox";

export default function BotForm({ userData, initialState, initialSharedData, edit, toggleEdit, setIsSubmit }) {

    const [formData, setFormData] = useState(initialState);
    const [sharedData, setSharedData] = useState(initialSharedData);

    const [showAdvanced, setShowAdvanced] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const { deleteWarning, toggleDeleteWarning, confirmMessage } = useDeleteWarning("Are you sure you want to permanently delete this assistant?", () => deleteBot(formData.botId))

    const toggleAdvanced = () => {
        setShowAdvanced((prev) => !prev);
    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSliderChange = (id, newScore) => {
        setFormData((prevFormData) => {
            const currentTraits = prevFormData.traits || [];

            const updatedTraits = newScore === 0
                ? currentTraits.filter((trait) => trait.id !== id) // Remove if score is 0
                : currentTraits.some((trait) => trait.id === id) // Check whether object exists in formData
                    ? currentTraits.map((trait) =>
                        trait.id === id ? { ...trait, score: newScore } : trait
                    ) // Update existing
                    : [...currentTraits, { id, score: newScore }]; // Add new

            return {
                ...prevFormData,
                traits: updatedTraits, // Only update traits
            };
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            let endpoint;
            if(edit) {
               endpoint = process.env.REACT_APP_EDITBOT; 
            } else {
                endpoint = process.env.REACT_APP_CREATEBOT;
            }
            const allData = { formData, sharedData };
            const response = await axiosInstance.post(
                endpoint,
                allData
            );
            if (response) {
                setMessage("Persona updated");
                setIsSubmit((prev) => !prev); // to refetch the bots
            }
        } catch (error) {
            console.error(error);
            setError(error.message);
        }

    };

    const deleteBot = async (botId) => {
        try {
            const response = await axiosInstance.delete(
                `${process.env.REACT_APP_DELETEBOT}/${botId}`,
            );
            if (response) {
                setIsSubmit((prev) => !prev); // to refetch the bots
            }
        } catch (error) {
            console.error(error);
            setError(error.message);
        }
    };

    const formFields = [
        { label: "Assistant's name", type: "text", name: "botName", value: formData?.botName },
        { label: "Writing style", type: "text", name: "style", value: formData?.style, inputType: "textarea" },
        { label: "Your story's world", type: "text", name: "worldbuilding", value: formData?.worldbuilding, inputType: "textarea" },
        { label: "Plot summary", type: "text", name: "plot", value: formData?.plot, inputType: "textarea" },
    ];

    const shareableFields = [
        { key: "shareUsername", label: "Username", value: userData.username },
        { key: "shareAboutMe", label: "About me", value: userData.shareAboutMe },
        { key: "shareInterestsHobbies", label: "My interests, favorite books, inspirations, etc.", value: userData.interestsHobbies },
    ];

    const customSelects = [
        { name: "perspective", value: formData.perspective, options: ["Third person limited", "First person", "Third person omniscient", "Second person"] },
        { name: "tense", value: formData.tense, options: ["Past tense", "Present tense"] }
    ]

    const emptyField = <p className="emptyField">This field is empty</p>;

    return (
        <div className="formBackground">
        <form onSubmit={handleSubmit} className="formContainer">

            <div className="formItem">
                <h1>{edit ? "Edit" : "New"} writing assistant</h1>
            </div>

            {/*Some text fields*/}
            {formFields.map(({ label, type, name, value, inputType }) => {
                return <ProfileField
                    label={label} 
                    type={type} 
                    name={name} 
                    value={value} 
                    onChange={handleChange} 
                    inputType={inputType} 
                    edit={edit} 
                    emptyField={emptyField}
                />
            })}

            {/*Some dropdown menus*/}
            {customSelects.map(({ name, value, options }) => {
                return <CustomSelect 
                    name={name} 
                    value={value} 
                    options={options} 
                    onChange={handleChange} 
                />
            })}

            {/*add characters. You can change how many text fields are added*/}
            <DynamicTextareas
                items={formData.characters}
                setItems={(characters) => // characters is the updated array from setItems
                    setFormData({ ...formData, characters: characters })
                }
                labelPrefix="Character"
                maxItems={10}
                fieldKey="character"
                edit={edit}
                emptyField={emptyField}
            />

            {/*Stylistic traits of the bot*/}
            <div className="formItem">
                <label className="smallLabel">Style traits</label>

                {sliderData.map(traitPair => {
                    // Find the current score for this slider's ID
                    const currentScore = formData.traits?.find((trait) => trait.id === traitPair.id)?.score || 0;

                    if(traitPair.isAdvanced && !showAdvanced) {
                        return null;
                    }

                    return (<div>
                        <label className="smallLabel sliderLabel">
                            <span className="labelLeft">{traitPair.leftTrait}</span>
                            <span className="labelCenter">{Math.abs(currentScore)}/100</span>
                            <span className="labelRight">{traitPair.rightTrait}</span>
                        </label>
                        <ReactSlider
                            className="customSlider"
                            thumbClassName="customThumb"
                            trackClassName="customTrack"
                            value={currentScore}
                            onChange={(value) => handleSliderChange(traitPair.id, value)}
                            min={-100}
                            max={100}
                            step={10} // Interval
                        />
                    </div>)
                })}

                <IconButton changeClass="textButton" func={toggleAdvanced} condition={showAdvanced} trueIcon={<FaChevronUp />} trueText="Show less" falseIcon={<FaChevronDown />} falseText="Show more" />
            </div>

            <div className="formItem">
                <label className="smallLabel">Select profile data to share</label>
            </div>

            {/*Choose user data to share*/}
            {shareableFields.map(({ key, label, value }) => (
                <ClickableCheckbox
                    key={key}
                    label={label}
                    value={value}
                    isSelected={sharedData[key]}
                    onToggle={() =>
                        setSharedData((prev) => ({ ...prev, [key]: !prev[key] }))
                    }
                />
            ))}

            {/*Choose writing goals to share*/}
            {userData.currentGoals.map((goal) => {
                const isSelected = sharedData.sharedGoals?.includes(goal.id) || false;
                return (
                    <ClickableCheckbox
                        key={goal.id}
                        label="Goal"
                        value={goal.goal}
                        isSelected={isSelected}
                        onToggle={() =>
                            setSharedData((prev) => ({
                                ...prev,
                                sharedGoals: isSelected
                                    ? prev.sharedGoals.filter((id) => id !== goal.id)
                                    : [...prev.sharedGoals, goal.id],
                            }))
                        }
                    />
                );
            })}

            <div className="botButtons">
                <IconButton type="submit" changeClass="botButton" icon={<FaSave/>} text="Submit" />
                {edit && <>
                    <IconButton changeClass="botButton" func={toggleEdit} icon={<RiCollapseDiagonal2Line/>} text="Close" />
                    <IconButton changeClass="iconButton" func={toggleDeleteWarning} icon={<MdDeleteForever/>} />
                </>}
            </div>

            {message && 
                <div className="formItem">
                    <div className="formInfo">{message}</div>
                </div>
            }
            
            {deleteWarning && confirmMessage}

            {error && (
                <div className="formItem">
                    {error}
                </div>
            )}
        </form>
        </div>
    );
}