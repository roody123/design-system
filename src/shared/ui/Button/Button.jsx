import { Ellipsis } from 'lucide-react';
import { getStyle } from '../../lib/getStyle/getStyle';
import styles from './Button.module.scss';

export const Button = (props) => {
    const {
        children,
        className,
        color, // primary, secondary, outline, transparent, disabled
        circle,
        cta,
        loading,
        disabled,
        ...otherProps
    } = props;

    const mode = {
        [styles.circle]: circle,
        [styles.cta]: cta,
        [styles.disabled]: disabled || loading,
    };

    const additional = [
        className,
        styles[color],
    ];

    return (
        <button
            className={getStyle(styles.button, mode, additional)}
            {...otherProps}
        >
            {loading ? (<Ellipsis className={styles.loader} />)
            : (
                <>
                    {children}
                    <span className={styles.underLine} />
                </>
            )}
        </button>
    );
};