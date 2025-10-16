import classNames from "classnames";
import { MESSAGES } from "../utils/constants";

export default function Status({ status }) {
    if (!status) return null;
    
    return (
        <div className={classNames('status', {
            'st-cor': status === `${MESSAGES.CORRECT}`,
            'st-incor': status !== `${MESSAGES.CORRECT}`,
        })}>
            {status}
        </div>
    )
}