import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoChevronBack, IoPeopleOutline, IoChevronForward, IoAddCircle } from "react-icons/io5";
import { useChildrens } from "../../../context/Childrens";
import { Image_URL } from "../../../config";
import Loader from "../../../components/Loader";
import "../../../style/Guardian/Stack/ChildAccounts.css";

export default function ChildAccounts() {
    const { childrenList } = useChildrens();
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleAddChild = () => {
        setLoading(true);
        navigate("/child-signup");
        setLoading(false);
    };

    const renderHeader = () => (
        <div className="header">
            <button className="backButton" onClick={() => navigate(-1)}>
                <IoChevronBack size={24} color="#fff" />
            </button>

            <span className="headerTitle">Family Accounts</span>

            <div style={{ width: 40 }} />
        </div>
    );

    const renderEmptyState = () => (
        <div className="emptyContainer">
            <IoPeopleOutline size={80} color="#ccc" />
            <p className="emptyText">No accounts added yet</p>
            <p className="emptySubText">
                Add your children to manage their activities.
            </p>
        </div>
    );

    const renderChildItem = (item, index) => (
        <div className="card" key={item.id || index}>
            <div className="cardContent">
                <img
                    src={`${Image_URL}${item?.profile}`}
                    alt="avatar"
                    className="avatar"
                />

                <div className="infoContainer">
                    <p className="childName">{item?.name || "Unknown"}</p>
                    <p className="childEmail">{item?.email}</p>
                </div>

                <IoChevronForward size={20} color="#bbb" />
            </div>
        </div>
    );

    if (loading) return <Loader message="Setting things up..." />;

    return (
        <div className="container">
            {renderHeader()}

            <div className="listPadding">
                {childrenList && childrenList.length > 0
                    ? childrenList.map(renderChildItem)
                    : renderEmptyState()}
            </div>

            <div className="footer">
                <button className="primaryButton" onClick={handleAddChild}>
                    <IoAddCircle size={20} style={{ marginRight: 8 }} />
                    <span className="buttonText">Add Child Account</span>
                </button>
            </div>
        </div>
    );
}