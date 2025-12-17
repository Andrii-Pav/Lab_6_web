import React, { useEffect } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './Auth.module.css';

function Login() {
    const { login, user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (user) navigate('/');
    }, [user, navigate]);

    const formik = useFormik({
        initialValues: { email: '', password: '' },
        validationSchema: Yup.object({
            email: Yup.string().email('Invalid email').required('Required'),
            password: Yup.string().required('Required'),
        }),
        onSubmit: (values) => {
            login(values.email);
            navigate('/');
        },
    });

    return (
        <div className={styles.container}>
            <div className={styles.headerBar}>Login page</div>
            <div className={styles.card}>
                <h2>Submit the form to sign in</h2>
                <form onSubmit={formik.handleSubmit}>
                    <input
                        type="email"
                        placeholder="E-mail"
                        {...formik.getFieldProps('email')}
                        className={styles.input}
                    />
                    {formik.touched.email && formik.errors.email && <div className={styles.error}>{formik.errors.email}</div>}

                    <input
                        type="password"
                        placeholder="Password"
                        {...formik.getFieldProps('password')}
                        className={styles.input}
                    />
                    {formik.touched.password && formik.errors.password && <div className={styles.error}>{formik.errors.password}</div>}

                    <div className={styles.linkContainer}>
                        Not a member? <Link to="/register">Sign up</Link>
                    </div>

                    <button type="submit" className={styles.submitBtn}>LOGIN ME</button>
                </form>
            </div>
        </div>
    );
}

export default Login;