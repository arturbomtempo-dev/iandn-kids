import { RequestHandler } from 'express';

const API_INFO = {
    projectTitle: 'I&N Kids',
    projectDescription:
        "Project developed with the goal of serving as the back-end for the I&N Kids website, a platform designed to reduce children's screen time by providing engaging and playful content and activities.",
    developer: 'Artur Bomtempo Colen',
    version: '1.0.0',
};

export const getApiInfo: RequestHandler = (req, res) => {
    res.status(200).json(API_INFO);
};
