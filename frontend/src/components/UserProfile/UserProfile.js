import Layout from "../Reusables/Layout";
import { useMode } from "../../utils/useMode";
import { FaEdit } from "react-icons/fa";
import { useState, useEffect } from "react";
import axiosInstance from "../../utils/axiosInstance";
import { ProfileField } from "../Reusables/ProfileField";
import { FaEye } from "react-icons/fa";
import IconButton from "../Reusables/IconButton";
import BackButton from '../Reusables/BackButton';
import { useChats } from "../../utils/useChats";
import AvatarManager from "../Avatar/AvatarManager";
import useAvatarToggler from "../Avatar/useAvatarToggler";
import { SkeletonProfile } from "../Reusables/Skeletons";
import DynamicTextareas from "../Reusables/DynamicTextareaList";

export default function UserProfile() {

    const { theme } = useMode();
    const { getUser, userData, loadingUser } = useChats();
    const { showAvatarGen, toggleAvatarGen } = useAvatarToggler();

    const [edit, setEdit] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [formData, setFormData] = useState(null);
    const [isSubmit, setIsSubmit] = useState(false);

    useEffect(() => {
        getUser();
    }, [getUser, isSubmit]);

    useEffect(() => {
        if(userData) {
            setFormData(userData);
        };
    }, [userData]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const toggleEdit = () => {
        setEdit((prev) => !prev);
        setMessage("");
    }

    const filterEmptyGoals = () => {
        const newFormData = {
            ...formData,
            currentGoals: formData.currentGoals.filter(goal => goal.goal.length > 0)
        };
        setFormData(newFormData);
        return newFormData;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const filteredFormData = filterEmptyGoals();
            setMessage("");
            const response = await axiosInstance.put(
                process.env.REACT_APP_UPDATEUSER,
                filteredFormData
            );
            if (response) {
                toggleEdit();
                setMessage(response.data.message);
                setIsSubmit((prev) => !prev);
            }
        } catch (error) {
            console.error(error);
            setError(error.message);
        }
    };

    const buttons = (
        <>
            <BackButton />
            <IconButton func={toggleEdit} condition={edit} trueIcon={<FaEye/>} trueText="View profile" falseIcon={<FaEdit />} falseText="Edit profile" changeClass="botButton" />
        </>
    );

    const formFields = [
        { label: "Username", type: "text", name: "username", value: formData?.username },
        { label: "Email (never shared with bots)", type: "text", name: "email", value: formData?.email },
        { label: "About me", type: "text", name: "aboutMe", value: formData?.aboutMe, inputType: "textarea" },
        { label: "My interests, favorite books, inspirations, etc.", type: "text", name: "interestsHobbies", value: formData?.interestsHobbies, inputType: "textarea" },
    ];

    const emptyField = <p className="emptyField">This field is empty</p>;

    return (
        <Layout theme={theme} buttons={buttons}>
            <form onSubmit={handleSubmit} className="formBackground">

                {(loadingUser || !formData) ? 
                    <SkeletonProfile /> :
                <div className={`formContainer ${(!loadingUser && formData) && "fade-in"}`}>
                    <AvatarManager 
                        id={userData.userId}
                        originalImage={userData.avatar && `data:image/webp;base64,${userData.avatar}`}
                        showAvatarGen={showAvatarGen.user}
                        toggleAvatarGen={() => toggleAvatarGen(null, "user")} 
                        entityType="user"
                        setIsSubmit={setIsSubmit}
                    />

                    {/*Some textareas*/}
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

                    {/*Add 1-3 writing goals*/}
                    <DynamicTextareas
                        items={formData.currentGoals}
                        setItems={(newGoals) =>
                            setFormData({ ...formData, currentGoals: newGoals })
                        }
                        labelPrefix="Writing goal"
                        maxItems={3}
                        fieldKey="goal"
                        edit={edit}
                        emptyField={emptyField}
                    />

                    {edit && <div className="formItem">
                        <button className="button" type="submit">
                            Save changes
                        </button>
                    </div>}

                    {message && (
                        <div className="formItem">
                        <p className="formInfo">{message}</p>
                        </div>
                    )}

                    {error && (
                        <div className="formItem">
                        <p className="formInfo errorMessage">{error}</p>
                        </div>
                    )}
                </div>}
            </form>
        </Layout>
    );
}