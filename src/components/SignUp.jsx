import React, { useEffect } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './Auth.module.css';

function SignUp() {
    const { login, user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (user) navigate('/');
    }, [user, navigate]);

    const formik = useFormik({
        initialValues: { email: '', password: '', retypePassword: '' },
        validationSchema: Yup.object({
            email: Yup.string().email('Invalid email').required('Required'),
            password: Yup.string().min(6, 'Too short').required('Required'),
            retypePassword: Yup.string()
                .oneOf([Yup.ref('password'), null], 'Passwords must match')
                .required('Required'),
        }),
        onSubmit: (values) => {
            login(values.email);
            navigate('/');
        },
    });

    return (
        <div className={styles.container}>
            <div className={styles.headerBar}>Sign Up page</div>
            <div className={styles.card}>
                <h2>Register the new account</h2>
                <form onSubmit={formik.handleSubmit}>
                    <input type="email" placeholder="E-mail" {...formik.getFieldProps('email')} className={styles.input} />
                    {formik.touched.email && formik.errors.email && <div className={styles.error}>{formik.errors.email}</div>}

                    <input type="password" placeholder="Password" {...formik.getFieldProps('password')} className={styles.input} />
                    {formik.touched.password && formik.errors.password && <div className={styles.error}>{formik.errors.password}</div>}

                    <input type="password" placeholder="Retype password" {...formik.getFieldProps('retypePassword')} className={styles.input} />
                    {formik.touched.retypePassword && formik.errors.retypePassword && <div className={styles.error}>{formik.errors.retypePassword}</div>}

                    <div className={styles.linkContainer}>
                        Already a member? <Link to="/login">Sign in</Link>
                    </div>

                    <button type="submit" className={styles.submitBtn}>SIGN ME UP</button>
                </form>
            </div>
        </div>
    );
}

export default SignUp;