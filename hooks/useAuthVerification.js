import { useCallback, useEffect, useMemo, useState } from 'react';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[\d\s\-()]{9,16}$/;

export function validateEmailFormat(value) {
  const trimmed = value.trim();
  if (!trimmed) return 'Email address is required.';
  if (!EMAIL_REGEX.test(trimmed)) return 'Enter a valid email address.';
  return '';
}

export function getPasswordChecks(password) {
  return {
    minLength: password.length >= 8,
    hasUpper: /[A-Z]/.test(password),
    hasLower: /[a-z]/.test(password),
    hasNumber: /\d/.test(password),
    hasSpecial: /[^A-Za-z0-9]/.test(password),
  };
}

export function useLoginVerification({ verifyCredentials, onSuccess }) {
  const [values, setValues] = useState({
    email: '',
    password: '',
  });
  const [touched, setTouched] = useState({
    email: false,
    password: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [authError, setAuthError] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  // Clear credential error whenever the user edits email or password
  useEffect(() => {
    if (authError) {
      setAuthError('');
    }
  }, [values.email, values.password]);

  const errors = useMemo(() => {
    const nextErrors = { email: '', password: '' };

    nextErrors.email = validateEmailFormat(values.email);

    if (!values.password) {
      nextErrors.password = 'Password is required.';
    } else if (values.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }

    return nextErrors;
  }, [values.email, values.password]);

  const isFormValid = useMemo(
    () => !errors.email && !errors.password,
    [errors]
  );

  const visibleErrors = useMemo(
    () => ({
      email: touched.email || submitted ? errors.email : '',
      password: touched.password || submitted ? errors.password : '',
    }),
    [errors, touched, submitted]
  );

  const setFieldValue = useCallback((field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleBlur = useCallback((field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }, []);

  const fillAdminCredentials = useCallback(() => {
    setValues({
      email: 'admin@gmail.com',
      password: 'Admin@123',
    });
    setTouched({ email: true, password: true });
    setAuthError('');
  }, []);

  const handleSubmit = useCallback(() => {
    setSubmitted(true);
    setTouched({ email: true, password: true });

    if (errors.email || errors.password) {
      return { ok: false, error: errors.email || errors.password };
    }

    const result = verifyCredentials(values.email.trim(), values.password);
    if (!result.ok) {
      setAuthError(result.error);
      return result;
    }

    setAuthError('');
    onSuccess(result.account);
    return result;
  }, [errors, values, verifyCredentials, onSuccess]);

  return {
    values,
    touched,
    errors: visibleErrors,
    rawErrors: errors,
    authError,
    rememberMe,
    setRememberMe,
    isFormValid,
    setFieldValue,
    handleBlur,
    handleSubmit,
    fillAdminCredentials,
  };
}

export function useRegisterVerification({ emailExists, onSuccess }) {
  const [values, setValues] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [agreed, setAgreed] = useState(false);
  const [touched, setTouched] = useState({
    fullName: false,
    email: false,
    phone: false,
    password: false,
    confirmPassword: false,
    agreed: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (submitError) {
      setSubmitError('');
    }
  }, [values, agreed]);

  const passwordChecks = useMemo(
    () => getPasswordChecks(values.password),
    [values.password]
  );

  const passwordScore = useMemo(
    () => Object.values(passwordChecks).filter(Boolean).length,
    [passwordChecks]
  );

  const passwordStrength = useMemo(() => {
    if (!values.password) return { label: '', color: '#64748B', score: 0 };
    if (passwordScore <= 2) return { label: 'Weak', color: '#F43F5E', score: passwordScore };
    if (passwordScore <= 4) return { label: 'Medium', color: '#FBBF24', score: passwordScore };
    return { label: 'Strong', color: '#4ADE80', score: passwordScore };
  }, [values.password, passwordScore]);

  const errors = useMemo(() => {
    const next = {
      fullName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      agreed: '',
    };

    const trimmedName = values.fullName.trim();
    if (!trimmedName) {
      next.fullName = 'Full name is required.';
    } else if (trimmedName.length < 3) {
      next.fullName = 'Full name must be at least 3 characters.';
    } else if (!/^[A-Za-z\s.'-]+$/.test(trimmedName)) {
      next.fullName = 'Full name should contain letters only.';
    }

    const emailErr = validateEmailFormat(values.email);
    if (emailErr) {
      next.email = emailErr;
    } else if (emailExists && emailExists(values.email.trim())) {
      next.email = 'This email is already registered.';
    }

    const trimmedPhone = values.phone.trim();
    if (!trimmedPhone) {
      next.phone = 'Phone number is required.';
    } else if (!PHONE_REGEX.test(trimmedPhone)) {
      next.phone = 'Enter a valid phone number (e.g. +94 77 456 7890).';
    }

    if (!values.password) {
      next.password = 'Password is required.';
    } else if (!passwordChecks.minLength) {
      next.password = 'Password must be at least 8 characters.';
    } else if (
      !passwordChecks.hasUpper ||
      !passwordChecks.hasLower ||
      !passwordChecks.hasNumber ||
      !passwordChecks.hasSpecial
    ) {
      next.password =
        'Use uppercase, lowercase, number, and a special character (e.g. Admin@123).';
    }

    if (!values.confirmPassword) {
      next.confirmPassword = 'Please confirm your password.';
    } else if (values.confirmPassword !== values.password) {
      next.confirmPassword = 'Passwords do not match.';
    }

    if (!agreed) {
      next.agreed = 'You must agree to the Terms & Privacy Policy.';
    }

    return next;
  }, [values, agreed, passwordChecks, emailExists]);

  const isFormValid = useMemo(
    () =>
      !errors.fullName &&
      !errors.email &&
      !errors.phone &&
      !errors.password &&
      !errors.confirmPassword &&
      !errors.agreed,
    [errors]
  );

  const visibleErrors = useMemo(
    () => ({
      fullName: touched.fullName || submitted ? errors.fullName : '',
      email: touched.email || submitted ? errors.email : '',
      phone: touched.phone || submitted ? errors.phone : '',
      password: touched.password || submitted ? errors.password : '',
      confirmPassword:
        touched.confirmPassword || submitted ? errors.confirmPassword : '',
      agreed: touched.agreed || submitted ? errors.agreed : '',
    }),
    [errors, touched, submitted]
  );

  const setFieldValue = useCallback((field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleBlur = useCallback((field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }, []);

  const toggleAgreed = useCallback(() => {
    setAgreed((prev) => !prev);
    setTouched((prev) => ({ ...prev, agreed: true }));
  }, []);

  const handleSubmit = useCallback(() => {
    setSubmitted(true);
    setTouched({
      fullName: true,
      email: true,
      phone: true,
      password: true,
      confirmPassword: true,
      agreed: true,
    });

    if (!isFormValid) {
      const firstError =
        errors.fullName ||
        errors.email ||
        errors.phone ||
        errors.password ||
        errors.confirmPassword ||
        errors.agreed;
      setSubmitError(firstError);
      return { ok: false, error: firstError };
    }

    setSubmitError('');
    const payload = {
      fullName: values.fullName.trim(),
      email: values.email.trim().toLowerCase(),
      phone: values.phone.trim(),
      password: values.password,
    };
    onSuccess(payload);
    return { ok: true, account: payload };
  }, [isFormValid, errors, values, onSuccess]);

  return {
    values,
    agreed,
    touched,
    errors: visibleErrors,
    rawErrors: errors,
    passwordChecks,
    passwordStrength,
    submitError,
    isFormValid,
    setFieldValue,
    handleBlur,
    toggleAgreed,
    handleSubmit,
  };
}
