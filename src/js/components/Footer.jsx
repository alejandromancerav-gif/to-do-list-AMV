import React from "react"

const Footer = ({count}) => {
    return (
        <div className="footer">
            {count === 0 ? "No to-do's, add a task" : `${count} tasks left`}
        </div>
    );
};

export default Footer;