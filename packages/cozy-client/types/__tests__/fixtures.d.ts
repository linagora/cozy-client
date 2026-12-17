export declare const TODO_1: {
    _id: string;
    _rev: string;
    _type: string;
    label: string;
    done: boolean;
};
export declare const TODO_2: {
    _id: string;
    _rev: string;
    _type: string;
    label: string;
    done: boolean;
};
export declare const TODO_3: {
    _id: string;
    _rev: string;
    _type: string;
    label: string;
    done: boolean;
};
export declare const TODO_4: {
    _id: string;
    _rev: string;
    _type: string;
    label: string;
    done: boolean;
};
export declare const TODOS: {
    _id: string;
    _rev: string;
    _type: string;
    label: string;
    done: boolean;
}[];
export declare const TODO_WITH_RELATION: {
    _id: number;
    _rev: string;
    _type: string;
    label: string;
    relationships: {
        attachments: {
            doctype: string;
            files: {
                _type: string;
                _id: number;
            }[];
        };
    };
};
export declare const AUTHORS: {
    id: number;
    _id: number;
    _type: string;
    name: string;
}[];
export declare const TODO_WITH_AUTHOR: {
    _id: number;
    _rev: string;
    _type: string;
    label: string;
    relationships: {
        authors: {
            doctype: string;
            data: {
                _type: string;
                _id: number;
            }[];
        };
    };
};
export declare const TODO_WITH_NONEXISTING_RELATIONSHIP: {
    _id: number;
    _rev: string;
    _type: string;
    label: string;
    relationships: {
        broken: {
            doctype: string;
            data: {
                _type: string;
                _id: number;
            }[];
        };
    };
};
export declare const FILE_1: {
    _id: number;
    _rev: string;
    _type: string;
    label: string;
    name: string;
};
export declare const FILE_2: {
    _id: number;
    _rev: string;
    _type: string;
    label: string;
};
export declare const APP_NAME = "cozy-client-test";
export declare const APP_VERSION = 2;
export declare const DOCTYPE_VERSION = 1;
export declare const SOURCE_ACCOUNT_ID = "123-456-abc";
export declare const SOURCE_ACCOUNT_IDENTIFIER = "testSourceAccountIdentifier";
export declare const SCHEMA: {
    todos: {
        doctype: string;
        doctypeVersion: number;
        relationships: {
            attachments: {
                type: string;
                doctype: string;
            };
            authors: {
                type: string;
                doctype: string;
            };
        };
    };
    files: {
        doctype: string;
        relationships: {
            icons: {
                type: string;
                doctype: string;
            };
        };
    };
};
