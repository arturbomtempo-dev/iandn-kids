const EMAIL_ACCOUNTS = {
    onboarding: { publicKey: 'V28D34g63Iod_3W8u', serviceId: 'service_aj1zzk3' },
    account: { publicKey: 'KPAPWpM_ygfsRm5D6', serviceId: 'service_fhaa9vs' },
    support: { publicKey: 'ubr4lcigzJRJxw53P', serviceId: 'service_1o6b0xx' },
};

const EMAIL_TEMPLATES = {
    accountCreated: { account: EMAIL_ACCOUNTS.onboarding, templateId: 'template_ryxvvr9' },
    newPost: { account: EMAIL_ACCOUNTS.onboarding, templateId: 'template_dwl2bmj' },
    accountUpdated: { account: EMAIL_ACCOUNTS.account, templateId: 'template_o0m9mja' },
    accountDeleted: { account: EMAIL_ACCOUNTS.account, templateId: 'template_ktjq9t6' },
    contactConfirmation: { account: EMAIL_ACCOUNTS.support, templateId: 'template_krb6flw' },
    passwordReset: { account: EMAIL_ACCOUNTS.support, templateId: 'template_7dqkgv9' },
};

function sendEmail({ account, templateId }, params) {
    emailjs.init(account.publicKey);
    return emailjs.send(account.serviceId, templateId, params);
}

function sendAccountCreatedEmail(userEmail, username, userPhone) {
    return sendEmail(EMAIL_TEMPLATES.accountCreated, {
        to: userEmail,
        username,
        userPhone,
        userEmail,
    });
}

function sendAccountUpdatedEmail(userEmail, username, userPhone) {
    return sendEmail(EMAIL_TEMPLATES.accountUpdated, {
        to: userEmail,
        username,
        userPhone,
        userEmail,
    });
}

function sendAccountDeletedEmail(userEmail, username) {
    return sendEmail(EMAIL_TEMPLATES.accountDeleted, { to: userEmail, username });
}

function sendNewPostEmail(userEmail, username, post) {
    return sendEmail(EMAIL_TEMPLATES.newPost, {
        to: userEmail,
        username,
        postId: post._id,
        postTitle: post.title,
        postAuthor: post.author,
    });
}

function sendContactConfirmationEmail(userEmail, username, message) {
    return sendEmail(EMAIL_TEMPLATES.contactConfirmation, {
        to: userEmail,
        username,
        message,
        userEmail,
    });
}

function sendPasswordResetEmail(userEmail, username, temporaryPassword) {
    return sendEmail(EMAIL_TEMPLATES.passwordReset, {
        to: userEmail,
        username,
        temporaryPassword,
    });
}
