import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import ErrorMessage from './ErrorMessage';
import styles from './Checkout.module.css';

const validationSchema = Yup.object({
    firstName: Yup.string()
        .matches(/^[A-Za-zА-Яа-яІіЇїЄєҐґ\s]+$/, 'Only alphabets are allowed for this field')
        .max(15, 'Must be 15 characters or less')
        .required('First Name is required'),
    lastName: Yup.string()
        .matches(/^[A-Za-zА-Яа-яІіЇїЄєҐґ\s]+$/, 'Only alphabets are allowed for this field')
        .max(20, 'Must be 20 characters or less')
        .required('Last Name is required'),
    email: Yup.string()
        .email('Invalid email address')
        .required('Email is required'),
    phone: Yup.string()
        .matches(/^[0-9]{10,12}$/, 'Phone number must be digits only (10-12)')
        .required('Phone is required'),
    address: Yup.string()
        .min(10, 'Address is too short')
        .required('Address is required'),
});

function Checkout() {
    const navigate = useNavigate();

    const formik = useFormik({
        initialValues: {
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            address: '',
        },
        validationSchema: validationSchema,
        onSubmit: (values) => {
            navigate('/success');
        },
    });

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Checkout</h1>

            <form onSubmit={formik.handleSubmit} className={styles.form}>

                <div className={styles.row}>
                    <div className={styles.fieldGroup}>
                        <label htmlFor="firstName">First Name</label>
                        <input
                            id="firstName"
                            type="text"
                            {...formik.getFieldProps('firstName')}
                            className={formik.touched.firstName && formik.errors.firstName ? styles.inputError : styles.input}
                        />
                        {formik.touched.firstName && formik.errors.firstName && (
                            <ErrorMessage message={formik.errors.firstName} />
                        )}
                    </div>

                    <div className={styles.fieldGroup}>
                        <label htmlFor="lastName">Last Name</label>
                        <input
                            id="lastName"
                            type="text"
                            {...formik.getFieldProps('lastName')}
                            className={formik.touched.lastName && formik.errors.lastName ? styles.inputError : styles.input}
                        />
                        {formik.touched.lastName && formik.errors.lastName && (
                            <ErrorMessage message={formik.errors.lastName} />
                        )}
                    </div>
                </div>

                <div className={styles.row}>
                    <div className={styles.fieldGroup}>
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            type="email"
                            {...formik.getFieldProps('email')}
                            className={formik.touched.email && formik.errors.email ? styles.inputError : styles.input}
                        />
                        {formik.touched.email && formik.errors.email && (
                            <ErrorMessage message={formik.errors.email} />
                        )}
                    </div>

                    <div className={styles.fieldGroup}>
                        <label htmlFor="phone">Phone</label>
                        <input
                            id="phone"
                            type="tel"
                            {...formik.getFieldProps('phone')}
                            className={formik.touched.phone && formik.errors.phone ? styles.inputError : styles.input}
                        />
                        {formik.touched.phone && formik.errors.phone && (
                            <ErrorMessage message={formik.errors.phone} />
                        )}
                    </div>
                </div>

                <div className={styles.fieldGroup}>
                    <label htmlFor="address">Address</label>
                    <input
                        id="address"
                        type="text"
                        {...formik.getFieldProps('address')}
                        className={formik.touched.address && formik.errors.address ? styles.inputError : styles.input}
                    />
                    {formik.touched.address && formik.errors.address && (
                        <ErrorMessage message={formik.errors.address} />
                    )}
                </div>

                {Object.keys(formik.errors).length > 0 && formik.submitCount > 0 && (
                    <div className={styles.globalError}>
                        Oh snap! Change a few things up and try submitting again.
                    </div>
                )}

                <div className={styles.footerButtons}>
                    <button
                        type="button"
                        className={styles.backBtn}
                        onClick={() => navigate('/cart')}
                    >
                        Go Back
                    </button>
                    <button type="submit" className={styles.continueBtn}>
                        Continue
                    </button>
                </div>
            </form>
        </div>
    );
}

export default Checkout;