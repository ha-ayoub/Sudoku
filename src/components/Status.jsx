import classNames from "classnames";

export default function Status({ status }) {
    if (!status) return null;
    
    return (
        <div className={classNames('status', {
            'st-cor': status === 'Correct!',
            'st-incor': status !== 'Correct!',
        })}>
            {status}
        </div>
    )
}