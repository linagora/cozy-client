import { QueryDefinition } from './queries/dsl';
export type Qualification = import("./models/document/qualification").Qualification;
export type NotesDoctype = "io.cozy.notes";
export type AppsDoctype = "io.cozy.apps";
export type SettingsDoctype = "io.cozy.settings";
export type OAuthClientsDoctype = "io.cozy-oauth.clients";
export type FilesDoctype = "io.cozy.files";
export type AccountsDoctype = "io.cozy.account";
export type KonnectorsDoctype = "io.cozy.konnectors";
export type TriggersDoctype = "io.cozy.triggers";
export type NextcloudFilesDoctype = "io.cozy.remote.nextcloud.files";
export type KnownDoctype = AccountsDoctype | TriggersDoctype | KonnectorsDoctype | NotesDoctype | AppsDoctype | SettingsDoctype | OAuthClientsDoctype | FilesDoctype;
export type Doctype = KnownDoctype | string;
export type AccountsDocument = {
    /**
     * - document identifier
     */
    _id?: string;
    /**
     * - slug of the associated konnector
     */
    account_type: string;
    /**
     * - user credentials
     */
    auth: Record<string, any>;
    /**
     * - additional data of the account, not encrypted by the stack (e.g. configuration)
     */
    data?: Record<string, any>;
    /**
     * - Name of the attribute in the auth object that can be used to name the account.
     */
    identifier?: string;
    /**
     * - list of ignored errors
     */
    mutedErrors?: any[];
    /**
     * - used by harvest and the konnectors to communicate
     */
    state?: string;
};
export type IOCozyAccount = CozyClientDocument & AccountsDocument;
export type KonnectorsDocument = {
    /**
     * - object containing aggregator data
     */
    aggregator?: object;
    /**
     * - list of categories (default: ['others'])
     */
    categories?: string[];
    /**
     * - whether the konnector runs on client or not
     */
    clientSide?: boolean;
    /**
     * - list of data types managed by the connector
     */
    data_types?: string[];
    /**
     * - identity information on the connector developer
     */
    developer?: {
        name?: string;
        url?: string;
    };
    /**
     * - name of the editor
     */
    editor: string;
    /**
     * - list of features added in the konnector
     */
    features?: object[];
    /**
     * - konnector fields
     */
    fields?: ManifestFields;
    /**
     * - list of folders required by the konnector to store files according to data types
     */
    folders?: Array<{
        defaultDir?: string;
    }>;
    /**
     * - interval of time between two runs of the konnector (default: weekly)
     */
    frequency?: "monthly" | "weekly" | "daily";
    /**
     * - path to the icon for the cozy-home
     */
    icon?: string;
    /**
     * - available languages (may differ from local)
     */
    langs?: string[];
    /**
     * - an object with language slug as property, each name property is an object of localized informations
     */
    locales?: object;
    /**
     * - konnector development language used (ex: node)
     */
    language?: string;
    /**
     * - current manifest version number
     */
    manifest_version?: string;
    /**
     * - list of message identifiers, which can be used to display information in known zones
     */
    measures?: string[];
    /**
     * - name of the konnector
     */
    name: string;
    /**
     * - prefix to display with the name
     */
    name_prefix?: string;
    /**
     * - object containing oAuth information, like scope
     */
    oauth?: object;
    /**
     * - additional parameters which should be passed to the konnector
     */
    parameters?: object;
    /**
     * - object to provide informations about a partnership related to the konnector
     */
    partnership?: object;
    /**
     * - map of permissions needed by the konnector
     */
    permissions?: object;
    /**
     * - list of one or more cozy-client qualification labels that the connector will associate with the files it retrieves
     */
    qualification_labels?: string[];
    /**
     * - 	an array of paths to the screenshots of the konnector (paths in the build)
     */
    screenshots?: string[];
    /**
     * - slug of the konnector
     */
    slug: string;
    /**
     * -	installation state of the konnector
     */
    state: string;
    /**
     * - where the files of the konnector can be downloaded (default: build branch)
     */
    source?: string;
    /**
     * - object defining properties for terms that need to be displayed/accepted by the user when installing the konnector
     */
    terms?: object;
    /**
     * - list of two values, first is the interval start hour, second is the interval end hour (ex: [15, 21]) based on GMT time zone
     */
    time_interval?: number[];
    /**
     * - type of application (konnector or webapp)
     */
    type: string;
    /**
     * - Store the installation state of the konnector
     */
    vendor_link?: string;
    /**
     * - current version number of the konnector
     */
    version: string;
};
export type IOCozyKonnector = CozyClientDocument & KonnectorsDocument;
export type Developer = {
    name: string;
    url: string;
};
export type Intent = {
    action: string;
    type: string[];
    href: string;
};
export type Locale = {
    long_description: string;
    screenshots: string[];
    short_description: string;
};
export type Permission = {
    type: string;
    description?: string;
    verbs?: string[];
    selector?: string;
    values?: string[];
};
export type Route = {
    folder: string;
    index: string;
    public: boolean;
};
export type Service = {
    type: string;
    file: string;
    debounce?: string;
    trigger: string;
    trigger_id: string;
};
export type Terms = {
    url: string;
    version: string;
};
export type AcceptDocumentsFromFlagship = {
    accepted_mime_types: string[];
    max_number_of_files: number;
    max_size_per_file_in_MB: number;
    /**
     * - The route provided by the cozy-app to trigger the upload user flow
     */
    route_to_upload: string;
};
export type AppsDocument = {
    /**
     * - The acceptance document details from flagship.
     */
    accept_documents_from_flagship?: AcceptDocumentsFromFlagship;
    /**
     * - Whether to accept file upload from cozy-flagship.
     */
    accept_from_flagship?: boolean;
    /**
     * - array of categories for your apps (see authorized categories), it will be ['others'] by default if empty
     */
    categories: string[];
    checksum: string;
    /**
     * - (standalone apps) name of the flag holding the URL of the app
     */
    client_url_flag?: string;
    created_at: string;
    /**
     * - name and url for the developer
     */
    developer: Developer;
    /**
     * - the editor’s name to display on the cozy-bar
     */
    editor: string;
    /**
     * - path to the icon for the home
     */
    icon: string;
    /**
     * - (application specific) a list of intents provided by this app
     */
    intents: Intent[];
    /**
     * - 	Languages available in the app
     */
    langs: string[];
    /**
     * - the SPDX license identifier
     */
    licence: string;
    /**
     * - links returned by cozy-stack with the app, `related` being the URL of the app
     */
    links?: {
        related?: string;
    };
    /**
     * - an object with language slug as property, each name property is an object of localized informations
     */
    locales: Record<string, Locale>;
    /**
     * - the name to display on the home
     */
    name: string;
    /**
     * - the prefix to display with the name
     */
    name_prefix: string;
    notifications: null;
    /**
     * - a map of permissions needed by the app
     */
    permissions: Record<string, Permission>;
    /**
     * - (application specific) a map of routes for the app
     */
    routes: Record<string, Route>;
    /**
     * - an array of paths to the screenshots of the application
     */
    screenshots: string[];
    /**
     * - 	(application specific) a map of the services associated with the app
     */
    services: Record<string, Service>;
    /**
     * - the default slug that should never change (alpha-numeric lowercase)
     */
    slug: string;
    /**
     * - where the files of the app can be downloaded
     */
    source: string;
    /**
     * - whether the app is a standalone app, whose URL is given by the flag named in client_url_flag
     */
    standalone?: boolean;
    state: string;
    /**
     * - an object defining properties for terms that need to be displayed/accepted by the user when installing the application
     */
    terms: Terms;
    /**
     * - type of application
     */
    type: "webapp";
    updated_at: string;
    /**
     * - the current version number
     */
    version: string;
};
export type IOCozyApp = CozyClientDocument & AppsDocument;
export type TriggersDocument = {
    /**
     * - document identifier
     */
    _id?: string;
    /**
     * - type of the trigger. Can be "at", "cron", "event", "every", "in", "webhook", "client"
     */
    type: string;
    /**
     * - type of worker. Can be "konnector" or "sendmail"
     */
    worker: string;
    /**
     * - Parameters to pass to the the worker. For example, when the worker is set to konnector, message contains the related konnector and the related account.
     */
    message: {
        account?: IOCozyAccount['id'];
        konnector?: IOCozyKonnector['slug'];
        folder_to_save?: IOCozyFolder['_id'];
        Data?: string;
    };
    /**
     * - state of the last executed jobs related to this trigger
     */
    current_state?: TriggerState;
    /**
     * - Arguments related to the type attribute. For example it's a cron configuration when the type is set to
     */
    arguments?: string;
};
export type IOCozyTrigger = CozyClientDocument & TriggersDocument;
export type TriggerState = {
    /**
     * - Global status of the trigger
     */
    status: 'queued' | 'running' | 'done' | 'errored';
    /**
     * - Date  of the last job in success
     */
    last_success: string;
    /**
     * - ID of the last job in success
     */
    last_successful_job_id: string;
    /**
     * - Date of the last executed job
     */
    last_execution: string;
    /**
     * - ID of the last executed job
     */
    last_executed_job_id: string;
    /**
     * - Date of the last job in failure
     */
    last_failure: string;
    /**
     * - ID of the last job in failure
     */
    last_failed_job_id: string;
    /**
     * - Date of the last job manually executed
     */
    last_manual_execution: string;
    /**
     * - ID of the last job manually executed
     */
    last_manual_job_id: string;
    /**
     * - Content of the last error
     */
    last_error: string;
};
export type DocumentCollection = Record<string, any>;
export type QueryResult = {
    /**
     * - The document, or the array of documents, matching the query (`null` when a single document is not found)
     */
    data: any;
    /**
     * - Documents related to the ones in `data` (i.e. the files referenced by a document)
     */
    included?: Array<any>;
    /**
     * - Meta information, like the total number of documents matching the query
     */
    meta?: {
        count?: number;
        [key: string]: any;
    };
    /**
     * - Links sent by cozy-stack with the response, like the pagination links
     */
    links?: Record<string, any>;
    /**
     * - Whether there are more documents to fetch
     */
    next?: boolean;
    /**
     * - Number of documents skipped by the query
     */
    skip?: number;
    /**
     * - Bookmark to use to fetch the next documents
     */
    bookmark?: string;
    /**
     * - Execution statistics of the query, when requested
     */
    execution_stats?: Record<string, any>;
};
export type LinkHooks = {
    /**
     * - Called when the link is set on a client
     */
    registerClient?: (client: import('./CozyClient').default) => any;
    /**
     * - Called (and awaited) when the client logs in
     */
    onLogin?: () => any;
};
export type Link = import('./links/CozyLink').default & LinkHooks;
export type LinkHandler = (operation: any, options: any, result: any, forward: any) => any;
export type ReduxStore = import('redux').Store<any, any>;
export type Token = string | object;
export type HydratedDocument = CozyClientDocument & Record<string, any>;
export type ClientResponse = QueryResult;
export type Mutation = {
    mutationType: string;
    [key: string]: any;
};
export type Manifest = {
    [key: string]: any;
    categories?: string[];
    category?: string;
    name?: string | {
        en: string;
    };
    available_version?: string;
    latest_version?: string | object;
    fields?: ManifestFields;
};
export type SanitizedManifest = {
    [key: string]: any;
    categories: string[];
    name?: string;
    availableVersion?: string;
    latestVersion?: string | object;
    fields?: ManifestFields;
};
export type ManifestField = {
    /**
     * - field type : can be "text" or "hidden" or "date" or "dropdown" or "password"
     */
    type?: string;
    /**
     * - field role : with "identifier" value
     */
    role?: string;
    /**
     * - is the field required or not
     */
    required?: boolean;
    /**
     * - is the field required or not (legacy)
     */
    isRequired?: boolean;
    /**
     * - encrypted value of the field (legacy)
     */
    encrypted?: boolean;
};
export type CozyState = {
    documents: DocumentsStateSlice;
    queries: QueriesStateSlice;
};
export type CozyStore = {
    cozy: CozyState;
};
export type ManifestFields = {
    [key: string]: ManifestField;
};
export type OldCozyClient = {
    /**
     * - URL of the Cozy
     */
    _url?: string;
    /**
     * - Token of a cookie-based instance
     */
    _token?: {
        token: string;
    };
    /**
     * - Whether the instance is an OAuth one
     */
    _oauth?: boolean;
    /**
     * - Resolves with the credentials of an OAuth instance: its OAuth client and its token
     */
    authorize?: () => Promise<{
        client: object;
        token: Record<string, any>;
    }>;
};
export type NodeEnvironment = {
    [key: string]: string | undefined;
    COZY_URL?: string;
    COZY_CREDENTIALS?: string;
};
export type QueryFetchStatus = "loading" | "loaded" | "pending" | "failed";
export type StoredQueryState = Omit<QueryState, 'data'> & {
    data: Array<string>;
};
export type QueriesStateSlice = Record<Doctype, StoredQueryState>;
export type IndexedDocuments = Record<string, CozyClientDocument>;
export type DocumentsStateSlice = Record<Doctype, IndexedDocuments>;
export type QueryStateWithoutData = {
    id: string;
    definition: QueryDefinition;
    fetchStatus: QueryFetchStatus;
    isFetching: boolean;
    lastFetch: number;
    lastUpdate: number;
    lastErrorUpdate: number;
    lastError: Error;
    hasMore: boolean;
    count: number;
    fetchedPagesCount: number;
    bookmark: string;
    execution_stats?: object;
    /**
     * - The relationships names, used to check hydrated documents
     */
    relationshipNames: Array<string>;
    options?: QueryOptions;
};
export type QueryStateData = {
    /**
     * - Collection of hydrated documents
     */
    data: object | any[];
};
export type QueryStateStoreData = {
    /**
     * - Collection of store's documents
     */
    storeData: object | any[];
};
export type QueryState = QueryStateWithoutData & QueryStateData & QueryStateStoreData;
export type AutoUpdateOptions = {
    /**
     * - Should documents be updated in the query (default: true)
     */
    update?: boolean;
    /**
     * - Should documents be added to the query (default: true)
     */
    add?: boolean;
    /**
     * - Should documents be removed from the query (default: true)
     */
    remove?: boolean;
};
export type QueryOptions = {
    /**
     * - Name of the query
     */
    as?: string;
    /**
     * - Shared-drive scope for io.cozy.files queries; equivalent to sharingById()
     */
    driveId?: string;
    /**
     * - Fetch policy to bypass fetching based on what's already inside the state. See "Fetch policies"
     */
    fetchPolicy?: Function;
    /**
     * - Options for the query auto update
     */
    autoUpdate?: AutoUpdateOptions;
    /**
     * - Does not seem to be used
     */
    update?: string;
    /**
     * - Callback when the query is errored
     */
    onError?: Function;
    /**
     * - If set to false, the query won't be executed
     */
    enabled?: boolean;
    /**
     * - If set to true, when the fetchStatus has already been loaded, it won't be updated during future fetches. Instead, a `isFetching` attribute will be used to indicate when background fetching is started.
     */
    backgroundFetching?: boolean;
    /**
     * - Whether documents should be returned already hydrated
     */
    hydrated?: boolean;
    /**
     * - If true, the "data" returned will be
     * a single doc instead of an array for single doc queries. Defaults to false for backward
     * compatibility but will be set to true in the future.
     */
    singleDocData?: boolean;
    /**
     * - If set to true, the query will be run directly on the current store's state
     */
    executeFromStore?: boolean;
    /**
     * - Deprecated: use forceLink:'stack'. Executes the query through StackLink only.
     */
    forceStack?: boolean;
    /**
     * - Route this query exclusively to the link whose name matches (e.g. 'dataproxy').
     */
    forceLink?: string;
};
export type Query = {
    definition: QueryDefinition;
    options: QueryOptions;
};
export type FetchMoreAble = {
    fetchMore: Function;
};
export type FetchAble = {
    fetch: Function;
};
export type UseQueryReturnValue = QueryState & FetchMoreAble & FetchAble;
export type UseMutationWithoutMutate = {
    /**
     * - Status of the current mutation
     */
    mutationStatus: QueryFetchStatus;
    /**
     * - Error if the mutation failed
     */
    error?: object;
    /**
     * - Data return after the mutation
     */
    data?: object;
};
export type UseMutationMutate = {
    /**
     * - Function to save the document
     */
    mutate: Function;
};
export type UseMutationReturnValue = UseMutationWithoutMutate & UseMutationMutate;
export type SaveSettingsFunction<T extends string> = (items: Partial<Record<T, any>>) => any;
export type UseSettingsReturnValue<T extends string> = {
    /**
     * - The setting's value
     */
    values: Record<T, any> | undefined;
    /**
     * - Function to edit the setting
     */
    save: SaveSettingsFunction<T>;
    /**
     * - Function to edit the setting
     */
    query: QueryStateWithoutData;
    /**
     * - Status of the current mutation
     */
    mutation: UseMutationWithoutMutate;
};
export type ReferencedByRelationship = {
    parent?: RelationshipParent;
    referenced_by?: ReferencedBy;
};
export type RelationshipParent = {
    links: {
        related: string;
    };
    data?: Reference;
};
export type ReferencedBy = {
    links: {
        self: string;
    };
    data: Reference[] | null;
};
export type Reference = {
    /**
     * - id of the document
     */
    id: string;
    /**
     * - doctype of the document
     */
    type: string;
};
export type ReferenceMap = Record<string, Array<Reference>>;
export type MutationOptions = {
    /**
     * - Shared drive scope for io.cozy.files creation through StackLink only
     */
    driveId?: string;
    /**
     * - Use 'stack' for online-only file creation when an offline link is configured
     */
    forceLink?: string;
    /**
     * - Deprecated: use forceLink:'stack' instead
     */
    forceStack?: boolean;
    /**
     * - Mutation id
     */
    as: string;
    /**
     * - Function to update the document
     */
    update: Function;
    /**
     * - Query update functions indexed by query id
     */
    updateQueries: Record<string, Function>;
};
export type UpdatedByApp = {
    /**
     * - Slug of the app that updated the document
     */
    slug: string;
    /**
     * - Date of the update
     */
    date: string;
    /**
     * - Version of the app that updated the document
     */
    version: number;
};
export type CozyMetadata = {
    /**
     * - Version of the doctype
     */
    doctypeVersion?: number;
    /**
     * - Version of the metadata
     */
    metadataVersion?: number;
    /**
     * - Date of creation
     */
    createdAt?: string;
    /**
     * - Slug of the app that created the document
     */
    createdByApp?: string;
    /**
     * - Version of the app that created the document
     */
    createdByAppVersion?: string;
    /**
     * - Date of the last update
     */
    updatedAt?: string;
    /**
     * - List of apps that updated the document
     */
    updatedByApps?: UpdatedByApp[];
    /**
     * - Id of the account associated to the document
     */
    sourceAccount?: string;
    /**
     * - Identifier of the source account
     */
    sourceAccountIdentifier?: string;
    /**
     * - Whether the document is marked as favorite
     */
    favorite?: boolean;
};
export type UploadedBy = {
    /**
     * - The slug of the application that has made the upload
     */
    slug: string;
    /**
     * - The version number of this application
     */
    version: string;
};
export type CozyMetadataFile = {
    /**
     * - The instance URL on which the file has created (useful if the file is shared between several cozy instances)
     */
    createdOn?: string;
    /**
     * - The server date/time of the last upload (when the content was changed)
     */
    uploadedAt?: string;
    /**
     * - The instance URL on which the file content was changed the last time
     */
    uploadedOn?: string;
    /**
     * - Information on which app has made the last upload
     */
    uploadedBy?: UploadedBy[];
};
export type CozyClientDocumentMeta = {
    /**
     * - Current revision of the document
     */
    rev?: string;
};
export type CozyClientDocument = {
    /**
     * - Id of the document
     */
    _id?: string;
    /**
     * - Id of the document
     */
    id?: string;
    /**
     * - Type of the document
     */
    _type?: string;
    /**
     * - Current revision of the document
     */
    _rev?: string;
    /**
     * - When the document has been deleted
     */
    _deleted?: boolean;
    /**
     * - Relationships of the document
     */
    relationships?: ReferencedByRelationship;
    /**
     * - referenced by of another document
     */
    referenced_by?: Reference[];
    /**
     * - Cozy Metadata
     */
    cozyMetadata?: CozyMetadata;
    /**
     * - Pouch Metadata
     */
    meta?: CozyClientDocumentMeta;
    /**
     * - When true the document should NOT be replicated to the remote database
     */
    cozyLocalOnly?: boolean;
    /**
     * - Id of a shared drive, only for shared io.cozy.files
     */
    driveId?: string;
};
export type FileMetadata = {
    /**
     * - The Note's content. See https://prosemirror.net/docs/ref/#model for more informations
     */
    content?: object;
    /**
     * - the schema used by prosemirror (with notes and marks serialized as arrays to preserve the order).
     */
    schema?: object;
    /**
     * - the initial title of the note (that will also be used for the file name)
     */
    title?: string;
    /**
     * - A brief description of the file
     */
    description?: string;
    /**
     * - Number of a note
     */
    version?: number;
    /**
     * - Qualification of the file
     */
    qualification?: Qualification;
    /**
     * - Country of the paper
     */
    country?: string;
    /**
     * - Expiration date of the paper
     */
    expirationDate?: string;
    /**
     * - Reference date of the paper
     */
    referencedDate?: string;
    /**
     * - Notice period of the paper, in days
     */
    noticePeriod?: string;
    /**
     * - Image EXIF date, if relevant
     */
    datetime?: string;
    /**
     * - Name of the instance
     */
    instanceName?: string;
    /**
     * - Information of the target of the shortcut
     */
    target?: {
        title?: string;
        category?: string;
    };
    /**
     * - Shortcut icon (base64 encoded image or svg binary if mimetype is not present)
     */
    icon?: string;
    /**
     * - Shortcut icon mimetype
     */
    iconMimeType?: string;
    /**
     * - An external Id, typically used for external apps
     */
    externalId?: string;
    /**
     * - Additional information to maintain link with external data source
     */
    externalDataSource?: {
        source?: string;
        creator?: string;
    };
};
export type FileDocument = {
    /**
     * - Id of the file
     */
    _id: string;
    /**
     * - Rev of the file
     */
    _rev: string;
    /**
     * - Doctype of the file
     */
    _type: FilesDoctype;
    /**
     * - Id of the parent folder
     */
    dir_id: string;
    /**
     * - Path of the file
     */
    path?: string;
    /**
     * - Name of the file
     */
    name: string;
    /**
     * - Metadata of the file
     */
    metadata: FileMetadata;
    /**
     * - Type of the file
     */
    type: string;
    /**
     * - Class of the file
     */
    class: string;
    /**
     * - Mime of the file
     */
    mime: string;
    /**
     * - Whether or not the file is executable
     */
    executable: boolean;
    /**
     * - Whether or not the file is client-side encrypted
     */
    encrypted: boolean;
    /**
     * - Creation date of the file
     */
    created_at: string;
    /**
     * - Last modification date of the file
     */
    updated_at: string;
    /**
     * - Size of the file, in bytes
     */
    size: number;
    /**
     * - Whether the folder is in the trash
     */
    trashed: boolean;
    /**
     * - Cozy Metadata
     */
    cozyMetadata?: CozyMetadata & CozyMetadataFile;
};
export type IOCozyFile = CozyClientDocument & FileDocument;
export type FolderDocument = {
    /**
     * - Id of the folder
     */
    _id: string;
    /**
     * - Parent folder
     */
    dir_id: string;
    /**
     * - Doctype of the folder
     */
    _type: FilesDoctype;
    /**
     * - Name of the folder
     */
    name: string;
    /**
     * - Metadata of the folder
     */
    metadata: object;
    /**
     * - Type of the folder
     */
    type: object;
    /**
     * - Folder path
     */
    path: string;
};
export type IOCozyFolder = CozyClientDocument & FolderDocument;
export type NextcloudFile = {
    /**
     * - Id of the file
     */
    _id: string;
    /**
     * - Id of the file
     */
    id: string;
    /**
     * - Doctype of the folder
     */
    _type: NextcloudFilesDoctype;
    /**
     * - Name of the file
     */
    name: string;
    /**
     * - Path to the file
     */
    path: string;
    /**
     * - Size of the file, in bytes
     */
    size: number;
    /**
     * - Path to the folder containing the file
     */
    parentPath: string;
    /**
     * - Old path when the file is in the trash
     */
    restore_path?: string;
    /**
     * - Type of the file
     */
    type: 'file' | 'directory';
    /**
     * - Last modification date of the file
     */
    updated_at: string;
    /**
     * - Mime of the file
     */
    cozyMetadata: {
        sourceAccount: string;
    };
    /**
     * - Links to the file into nextcloud server
     */
    links: {
        self: string;
    };
};
export type OAuthClientDocument = {
    /**
     * - Id of the client
     */
    _id: string;
    /**
     * - Doctype of the client
     */
    _type: OAuthClientsDoctype;
    software_id: string;
    software_version: string;
    client_id: string;
    client_name: string;
    client_kind: string;
    client_uri: string;
    logo_uri: string;
    policy_uri: string;
    notification_platform: string;
    notification_device_token: string;
    redirect_uris: Array<string>;
};
export type IOCozyOAuthClient = CozyClientDocument & OAuthClientDocument;
export type ContactName = {
    /**
     * - The family name (example: "House")
     */
    familyName?: string;
    /**
     * - The given name (example: "Gregory")
     */
    givenName?: string;
    /**
     * - The additional name (example: "J.")
     */
    additionalName?: string;
    /**
     * - The name prefix (example: "Dr.")
     */
    namePrefix?: string;
    /**
     * - The name suffix (example: "III")
     */
    nameSuffix?: string;
};
export type ContactEmail = {
    /**
     * - Email address
     */
    address: string;
    /**
     * - A user-provided localized type (example: `"Personal"`, `"Professional"`, `"Other"`)
     */
    type?: string;
    /**
     * - A keyword to identify the type, must be `work|home`
     */
    label?: 'work' | 'home';
    /**
     * - Indicates a preferred-use address
     */
    primary?: boolean;
};
export type ContactExtendedAddress = {
    /**
     * - Locality name
     */
    locality?: string;
    /**
     * - Building number
     */
    building?: string;
    /**
     * - Stairs number
     */
    stairs?: string;
    /**
     * - Apartment floor
     */
    floor?: string;
    /**
     * - Apartment number
     */
    apartment?: string;
    /**
     * - Entry code
     */
    entrycode?: string;
};
export type ContactGeo = {
    /**
     * - Coordinates of the address, must be [long, lat]
     */
    geo?: Array<number>;
    /**
     * - The category of the address type
     */
    cozyCategory?: "home" | "work";
};
export type ContactAddress = {
    /**
     * - Id of the address
     */
    id?: string;
    /**
     * - Street name
     */
    street?: string;
    /**
     * - P.O Box number
     */
    pobox?: string;
    /**
     * - City name
     */
    city?: string;
    /**
     * - Region name
     */
    region?: string;
    /**
     * - Lane number
     */
    number?: string;
    /**
     * - Postal code
     */
    code?: string;
    /**
     * - Postal code, in the address format written by the connectors
     */
    postcode?: string;
    /**
     * - Country name
     */
    country?: string;
    /**
     * - A user-provided localized type (example: `"Personal"`, `"Professional"`, `"Other"`)
     */
    type?: string;
    /**
     * - A keyword to identify the type, must be `work|home`
     */
    label?: 'work' | 'home';
    /**
     * - Indicates a preferred-use address
     */
    primary?: boolean;
    extendedAddress?: ContactExtendedAddress;
    /**
     * - Unstructured version of the address
     */
    formattedAddress?: string;
    geo?: ContactGeo;
};
export type ContactPhone = {
    /**
     * - Phone number
     */
    number: string;
    /**
     * - A user-provided localized type (example: `"Personal"`, `"Professional"`, `"Other"`), could be provided by Contacts app too as `voice|fax|cell`
     */
    type?: string;
    /**
     * - A keyword to identify the type, must be `work|home`
     */
    label?: 'work' | 'home';
    /**
     * - Indicates a preferred-use number
     */
    primary?: boolean;
};
export type ContactCozy = {
    url: string;
    /**
     * - A user-provided localized type (example: `"Personal"`, `"Professional"`, `"Other"`)
     */
    type?: string;
    /**
     * - A keyword to identify the type, must be `work|home`
     */
    label?: 'work' | 'home';
    /**
     * - Indicates a preferred-use instance
     */
    primary?: boolean;
};
export type ContactMetadata = {
    /**
     * - Whether the contact has been created by cozy
     */
    cozy: boolean;
    /**
     * - Google metadata
     */
    google: object;
    /**
     * - Used for migrations. Current version is 1
     */
    version: number;
};
export type ContactDocument = {
    /**
     * - Used to sort contacts in different ways
     */
    indexes: {
        byFamilyNameGivenNameEmailCozyUrl: string;
    };
    /**
     * - Displayed name in cozy applications
     */
    displayName: string;
    /**
     * - Unstructured representation of the name (example: "Dr. Gregory House, M.D.")
     */
    fullname?: string;
    /**
     * - Structured representation of the name
     */
    name?: ContactName;
    /**
     * - Birthday (example: "1959-05-15")
     */
    birthday?: string;
    /**
     * - Gender (example: "female")
     */
    gender?: 'male' | 'female';
    /**
     * - Note
     */
    note?: string;
    /**
     * - Email addresses
     */
    email?: Array<ContactEmail>;
    /**
     * - Addresses
     */
    address?: Array<ContactAddress>;
    /**
     * - Phone numbers
     */
    phone?: Array<ContactPhone>;
    /**
     * - Cozy instances
     */
    cozy?: Array<ContactCozy>;
    /**
     * - Cozy instance url (deprecated)
     */
    url?: string;
    /**
     * - Company
     */
    company: string;
    /**
     * - Job title
     */
    jobTitle: string;
    /**
     * - true if the contact is marked for removal and will be deleted soon (e.g. after remote deletion is confirmed)
     */
    trashed?: boolean;
    /**
     * - Whether the contact matches the cozy owner (defaults to false)
     */
    me: boolean;
    /**
     * - 2-letter iso3166 country codes (can be set in io.cozy.identities for legal reasons in Banks)
     */
    nationalities?: Array<string>;
    /**
     * - City of birth of a contact (can be set in io.cozy.identities for legal reasons in Banks)
     */
    birthcity?: string;
    /**
     * - Country of birth of a contact (can be set in io.cozy.identities for legal reasons in Banks)
     */
    birthcountry?: string;
    /**
     * - Previous metadata information
     */
    metadata: ContactMetadata;
};
export type IOCozyContact = CozyClientDocument & ContactDocument;
export type ClientError = {
    status?: string;
};
export type FilePlugin = {
    externalDataDirectory?: object;
    cacheDirectory?: object;
    externalCacheDirectory?: object;
    dataDirectory?: object;
};
export type InAppBrowser = {
    open: Function;
};
export type AppMetadata = {
    /**
     * - slug of the application/konnector which created this data
     */
    slug?: string;
    /**
     * - version of the application/konnector which created this data
     */
    version?: string;
    /**
     * - id of the account associated to the konnector which created this data
     */
    sourceAccount?: string;
    /**
     * - source account identifier account associated to the konnector which created this data
     */
    sourceAccountIdentifier?: string;
};
export type ClientCapabilities = {
    /**
     * - Whether OIDC login is possible with this Cozy
     */
    can_auth_with_oidc?: boolean;
    /**
     * - Whether password login is possible with this Cozy
     */
    can_auth_with_password?: boolean;
    /**
     * - Whether magic-link login is possible with this Cozy
     */
    can_auth_with_magic_links?: boolean;
    /**
     * - Whether file versioning is active on this Cozy
     */
    file_versioning?: boolean;
    /**
     * - Whether the stack has been configured to use flat subdomains
     */
    flat_subdomains?: boolean;
};
export type CouchDBDocument = {
    /**
     * - Id of the document
     */
    _id: string;
    /**
     * - Current revision of the document
     */
    _rev: string;
    /**
     * - When the document has been deleted
     */
    _deleted?: boolean;
    /**
     * - Relationships of the document
     */
    relationships?: object;
};
export type CouchDBBulkResult = {
    ok: boolean;
    id: string;
    rev: string;
    /**
     * - Name of the error, when the document could not be saved
     */
    error?: string | null;
    /**
     * - Reason of the error, when the document could not be saved
     */
    reason?: string | null;
};
export type ViewKey = Array<string> | string;
export type DocId = string;
export type CouchDBViewCursor = [ViewKey, DocId];
export type Theme = {
    id: string;
    label: string;
    icon: string;
    items: Array<QualificationAttributes>;
    defaultItems?: Array<string>;
};
export type ThemesList = Array<Theme>;
export type ThemesLabels = 'identity' | 'family' | 'work_study' | 'health' | 'home' | 'transport' | 'finance' | 'invoice' | 'others';
export type QualificationAttributes = {
    label: string;
    purpose?: string;
    sourceCategory?: string;
    sourceSubCategory?: string;
    subjects?: Array<string>;
};
export type IdentityLabel = 'identity_photo' | 'national_id_card' | 'passport' | 'residence_permit' | 'family_record_book' | 'birth_certificate' | 'driver_license' | 'other_identity_document' | 'citizen_registration_certificate' | 'personal_sporting_licence' | 'electoral_card' | 'note_identity_document';
export type FamilyLabel = 'family_record_book' | 'birth_certificate' | 'wedding' | 'pacs' | 'divorce' | 'large_family_card' | 'caf' | 'other_family_document' | 'payment_proof_family_allowance' | 'single_parent_benefit' | 'note_family_document' | 'person_insurance';
export type WorkStudyLabels = 'diploma' | 'work_contract' | 'pay_sheet' | 'unemployment_benefit' | 'pension' | 'gradebook' | 'student_card' | 'resume' | 'motivation_letter' | 'other_work_document' | 'work_disability_recognition' | 'school_attendance_certificate' | 'employment_center_certificate' | 'school_insurance_certificate' | 'note_work_document' | 'expense_claim';
export type HealthLabels = 'health_certificate' | 'health_book' | 'national_health_insurance_card' | 'health_insurance_card' | 'prescription' | 'health_invoice' | 'national_health_insurance_right_certificate' | 'work_disability_recognition' | 'pregnancy_medical_certificate' | 'other_health_document' | 'note_health_document';
export type HomeLabels = 'phone_invoice' | 'isp_invoice' | 'telecom_invoice' | 'energy_invoice' | 'water_invoice' | 'other_invoice' | 'house_sale_agreeement' | 'building_permit' | 'technical_diagnostic_record' | 'lease' | 'rent_receipt' | 'house_insurance' | 'work_quote' | 'work_invoice' | 'other_house_document' | 'unfit_for_habitation_declaration' | 'accommodation_proof' | 'note_house_document' | 'real_estate_insurance' | 'condition_report';
export type TransportLabels = 'driver_license' | 'vehicle_registration' | 'car_insurance' | 'mechanic_invoice' | 'transport_invoice' | 'other_transport_document' | 'transport_card' | 'note_transport_document';
export type FinanceLabels = 'fine' | 'tax_certificate' | 'tax_return' | 'tax_notice' | 'tax_timetable' | 'pay_sheet' | 'receipt' | 'other_tax_document' | 'bank_details' | 'bank_statement' | 'loan_agreement' | 'other_bank_document' | 'payment_proof_family_allowance' | 'other_revenue' | 'single_parent_benefit' | 'real_estate_tax' | 'note_finance' | 'expense_claim';
export type InvoiceLabels = 'phone_invoice' | 'isp_invoice' | 'telecom_invoice' | 'energy_invoice' | 'water_invoice' | 'appliance_invoice' | 'web_service_invoice' | 'restaurant_invoice' | 'work_invoice' | 'transport_invoice' | 'health_invoice' | 'other_invoice' | 'note_invoice' | 'expense_claim' | 'energy_contract' | 'grocery_invoice';
export type ActivityLabels = 'personal_sporting_licence' | 'other_activity_document' | 'fidelity_card' | 'note_activity_document';
export type OthersLabels = 'other_administrative_document' | 'note_other';
export type ItemsLabels = IdentityLabel | FamilyLabel | WorkStudyLabels | HealthLabels | HomeLabels | TransportLabels | FinanceLabels | InvoiceLabels | ActivityLabels | OthersLabels;
export type iconPeopleLabels = 'national_id_card' | 'other_identity_document' | 'resume' | 'work_disability_recognition';
export type iconWorkLabels = 'employment_center_certificate' | 'motivation_letter' | 'other_work_document' | 'school_attendance_certificate' | 'school_insurance_certificate' | 'student_card' | 'unemployment_benefit' | 'work_contract';
export type iconJusticeLabels = 'fine';
export type iconGlobeLabels = 'residence_permit';
export type iconPlaneLabels = 'passport';
export type iconImageLabels = 'identity_photo';
export type iconShopLabels = 'fidelity_card' | 'grocery_invoice';
export type iconGouvLabels = 'electoral_card';
export type iconSchoolLabels = 'diploma' | 'gradebook';
export type iconChildLabels = 'birth_certificate';
export type iconEmailLabels = 'receipt';
export type iconLaudryLabels = 'appliance_invoice';
export type iconHomeLabels = 'accommodation_proof' | 'building_permit' | 'condition_report' | 'house_insurance' | 'house_sale_agreeement' | 'lease' | 'mechanic_invoice' | 'other_house_document' | 'real_estate_insurance' | 'rent_receipt' | 'technical_diagnostic_record' | 'unfit_for_habitation_declaration' | 'work_invoice' | 'work_quote';
export type iconBenefitLabels = 'loan_agreement' | 'other_revenue' | 'pay_sheet' | 'payment_proof_family_allowance' | 'pension';
export type iconEuroLabels = 'other_bank_document';
export type iconBankCheckLabels = 'bank_details';
export type iconBankLabels = 'other_administrative_document' | 'other_tax_document' | 'real_estate_tax' | 'tax_certificate' | 'tax_notice' | 'tax_return' | 'tax_timetable';
export type iconCarLabels = 'car_insurance' | 'driver_license' | 'other_transport_document' | 'transport_card' | 'transport_invoice' | 'vehicle_registration';
export type iconLightningLabels = 'energy_contract' | 'energy_invoice';
export type iconTelecomLabels = 'isp_invoice' | 'telecom_invoice' | 'web_service_invoice';
export type iconTelephoneLabels = 'phone_invoice';
export type iconWaterLabels = 'water_invoice';
export type iconRemboursementLabels = 'expense_claim';
export type iconRestaurantLabels = 'restaurant_invoice';
export type iconBillLabels = 'other_invoice';
export type iconTeamLabels = 'caf' | 'citizen_registration_certificate' | 'divorce' | 'family_record_book' | 'large_family_card' | 'other_family_document' | 'pacs' | 'single_parent_benefit' | 'wedding';
export type iconFitnessLabels = 'other_activity_document' | 'personal_sporting_licence';
export type iconHeartLabels = 'health_book' | 'health_certificate' | 'health_insurance_card' | 'health_invoice' | 'national_health_insurance_card' | 'national_health_insurance_right_certificate' | 'other_health_document' | 'person_insurance' | 'pregnancy_medical_certificate' | 'prescription';
export type iconExchangeLabels = 'bank_statement';
export type iconFileTypeNoteLabels = 'note_activity_document' | 'note_family_document' | 'note_finance' | 'note_health_document' | 'note_house_document' | 'note_identity_document' | 'note_invoice' | 'note_transport_document' | 'note_work_document';
export type IconQualificationLabels = 'bank-check' | 'bank' | 'benefit' | 'bill' | 'car' | 'child' | 'email' | 'euro' | 'exchange' | 'file-type-note' | 'fitness' | 'globe' | 'gouv' | 'heart' | 'home' | 'image' | 'justice' | 'laudry' | 'lightning' | 'people' | 'plane' | 'remboursement' | 'restaurant' | 'school' | 'shop' | 'team' | 'telecom' | 'telephone' | 'water' | 'work';
export type iconLabelPairs = {
    icon: IconQualificationLabels;
    labels: Array<string>;
};
export type DACCMeasure = {
    /**
     * - It must match an existing measure name on the DACC server
     */
    measureName: string;
    /**
     * - Start of the aggregation period. Should be in YYYY-MM-DD format
     */
    startDate: string;
    /**
     * - The measured value on the aggregation period
     */
    value: number;
    /**
     * - The slug of the app creating the measure
     */
    createdBy: string;
    /**
     * - Should be a {key: value} where the key is set in the measure definition.
     */
    group1: object;
    /**
     * - Should be a {key: value} where the key is set in the measure definition.
     */
    group2: object;
    /**
     * - Should be a {key: value} where the key is set in the measure definition.
     */
    group3: object;
};
export type DACCAggregatesParams = {
    /**
     * - It must match an existing measure name on the DACC server
     */
    measureName: string;
    /**
     * - Start of the aggregation period. Should be in YYYY-MM-DD format
     */
    startDate: string;
    /**
     * - End of the aggregation period. Should be in YYYY-MM-DD format
     */
    endDate: string;
};
export type DACCAggregatesResponse = Array<DACCAggregate>;
export type DACCAggregate = {
    /**
     * - The name of the measures aggregate
     */
    measureName: string;
    /**
     * - The aggregation start date
     */
    startDate: string;
    /**
     * - The aggregate sum
     */
    sum: number;
    /**
     * - The aggregate count
     */
    count: number;
    /**
     * - The aggregate count of values different from zero
     */
    countNotZero: number;
    /**
     * - The aggregate average
     */
    avg: number;
    /**
     * - The aggregate min
     */
    min: number;
    /**
     * - The aggregate max
     */
    max: number;
    /**
     * - The aggregate standard deviation
     */
    std: number;
};
export type Coordinates = {
    /**
     * - The latitude, in decimal degrees
     */
    lat: number;
    /**
     * - The longitude, in decimal degrees
     */
    lon: number;
};
export type OpenURLCallback = (url: string) => any;
export type SessionCode = string;
export type PKCECodes = {
    codeVerifier?: string;
    codeChallenge?: string;
};
export type SubdomainType = 'flat' | 'nested';
export type CozyLinkData = {
    /**
     * - The Cozy's domain (i.e. 'mycozy.cloud')
     */
    cozyBaseDomain: string;
    /**
     * - The Cozy's name (i.e. 'claude')
     */
    cozyName: string;
    /**
     * - The link's path (i.e. '#/folder/SOME_FOLDER_ID')
     */
    hash?: string;
    /**
     * - The link's path (i.e. '/public/')
     */
    pathname?: string;
    /**
     * - The link's protocol (i.e. 'https')
     */
    protocol: string;
    /**
     * - The link's searchParams (i.e. 'id=SOME_FOLDER_ID&sharecode=SOME_SHARECODE')
     */
    searchParams?: string;
    /**
     * - The link's slug (i.e. 'drive' or 'notes)
     */
    slug: string;
};
export type RedirectLinkData = {
    /**
     * - The redirect link's slug (i.e. 'drive')
     */
    slug: string;
    /**
     * - The redirect link's path (i.e. 'public')
     */
    pathname: string;
    /**
     * - The redirect link's path (i.e. '/folder/SOME_FOLDER_ID')
     */
    hash: string;
};
export type ConflictOptions = {
    /**
     * - Custom delimiter before the incremented number. Defaults to parenthesized copy counters.
     */
    delimiter?: string;
};
export type useState<T> = [T, import('react').Dispatch<import('react').SetStateAction<T>>];
export type InstanceData = {
    /**
     * - The email of the instance
     */
    email: string;
    /**
     * - The locale used on the server
     */
    locale: string;
    /**
     * - The public displayed name of the instance
     */
    public_name?: string;
    /**
     * - UUID associated with the instance
     */
    uuid?: string;
    /**
     * - The name of the context attached to the instance
     */
    context?: string;
    /**
     * - Redirect to a specific route after the login (format: 'appslug/#/path/to/route'). This value has priority over the Context's default_redirection
     */
    default_redirection?: string;
    /**
     * - Whether or not the onboarding is complete
     */
    onboarding_finished?: boolean;
    /**
     * - Whether or not the Cozy has a password defined (i.e. may be false for OIDC instances)
     */
    password_defined?: boolean;
    /**
     * - Authentication type (basic or 2FA)
     */
    auth_mode?: 'basic' | 'two_factor_mail';
    /**
     * - An identifier to check authentication from OIDC
     */
    oidc_id?: string;
    /**
     * - Terms of Service signed version
     */
    tos?: string;
    /**
     * - Terms of Service latest version
     */
    tos_latest?: string;
    /**
     * - URL of the legal notice (given by cozy-stack)
     */
    legal_notice_url?: string;
};
export type Instance = {
    /**
     * - data from Instance Query
     */
    data: InstanceData;
};
export type ContextData = {
    /**
     * - Redirect to a specific route after the login (format: 'appslug/#/path/to/route')
     */
    default_redirection?: string;
    /**
     * - Redirect to a specific route after the onboarding (format: appslug/#/path/to/route')
     */
    onboarded_redirection?: string;
    /**
     * - Link that the user can use to get help (i.e. 'https://forum.cozy.io/')
     */
    help_link?: string;
    /**
     * - Url of the instance's Manager that can be use to enable/disable premium features
     */
    manager_url?: string;
    /**
     * - Whether or not the Cozy can show links to the Manager in order to enable/disable premium features
     */
    enable_premium_links?: boolean;
};
export type Context = {
    /**
     * - data from Context Query
     */
    data: ContextData;
};
export type DiskUsageData = {
    /**
     * - Value in bytes representing the maximum space available. Omitted means unlimited
     */
    quota?: string;
    /**
     * - Value in bytes representing the space used
     */
    used: string;
    /**
     * - Value in bytes representing the space used by files in their last version
     */
    files: string;
    /**
     * - Value in bytes representing the space used by files in their older version
     */
    versions: string;
    /**
     * - Value in bytes representing the space used by files in the trash
     */
    trash?: string;
};
export type DiskUsage = {
    /**
     * - data from DiskUsage Query
     */
    data: DiskUsageData;
};
export type InstanceInfo = {
    /**
     * - Whether or not the queries have been loaded
     */
    isLoaded: boolean;
    /**
     * - The Cozy's instance parameters
     */
    instance: Instance;
    /**
     * - The Cozy's context parameters
     */
    context: Context;
    /**
     * - The Cozy's disk usage
     */
    diskUsage: DiskUsage;
};
export type CountryISO = {
    /**
     * - ISO 3166-1 alpha-2
     */
    code2: string;
    /**
     * - ISO 3166-1 alpha-3
     */
    code3: string;
    /**
     * - ISO 3166-1 numeric
     */
    number: string;
};
export type Country = {
    /**
     * - ISO 3166-1 alpha-2
     */
    code2: string;
    /**
     * - ISO 3166-1 alpha-3
     */
    code3: string;
    /**
     * - ISO 3166-1 numeric
     */
    number: string;
    /**
     * - Country name
     */
    name: string;
};
/**
 * @typedef {import("./models/document/qualification").Qualification} Qualification
 */
/**
 * @typedef {"io.cozy.notes"} NotesDoctype
 * @typedef {"io.cozy.apps"} AppsDoctype
 * @typedef {"io.cozy.settings"} SettingsDoctype
 * @typedef {"io.cozy-oauth.clients"} OAuthClientsDoctype
 * @typedef {"io.cozy.files"} FilesDoctype
 * @typedef {"io.cozy.account"} AccountsDoctype
 * @typedef {"io.cozy.konnectors"} KonnectorsDoctype
 * @typedef {"io.cozy.triggers"} TriggersDoctype
 * @typedef {"io.cozy.remote.nextcloud.files"} NextcloudFilesDoctype
 * @typedef {AccountsDoctype|TriggersDoctype|KonnectorsDoctype|NotesDoctype|AppsDoctype|SettingsDoctype|OAuthClientsDoctype|FilesDoctype} KnownDoctype
 * @typedef {KnownDoctype|string} Doctype
 */
/**
 * @typedef {object} AccountsDocument
 * @property {String} [_id] - document identifier
 * @property {String} account_type - slug of the associated konnector
 * @property {Record<string, any>} auth - user credentials
 * @property {Record<string, any>} [data] - additional data of the account, not encrypted by the stack (e.g. configuration)
 * @property {String} [identifier] - Name of the attribute in the auth object that can be used to name the account.
 * @property {Array} [mutedErrors] - list of ignored errors
 * @property {String} [state] - used by harvest and the konnectors to communicate
 * @typedef {CozyClientDocument & AccountsDocument} IOCozyAccount - An io.cozy.accounts document
 */
/**
 * @typedef {object} KonnectorsDocument
 * See https://docs.cozy.io/en/cozy-doctypes/docs/io.cozy.konnectors/
 *
 * @property {object} [aggregator] - object containing aggregator data
 * @property {String[]} [categories] - list of categories (default: ['others'])
 * @property {Boolean} [clientSide] - whether the konnector runs on client or not
 * @property {String[]} [data_types] - list of data types managed by the connector
 * @property {object} [developer] - identity information on the connector developer
 * @property {String} [developer.name] - name of the developer
 * @property {String} [developer.url] - url of the developer
 * @property {String} editor - name of the editor
 * @property {object[]} [features] - list of features added in the konnector
 * @property {ManifestFields} [fields] - konnector fields
 * @property {Array<{ defaultDir?: string }>} [folders] - list of folders required by the konnector to store files according to data types
 * @property {"monthly"|"weekly"|"daily"} [frequency] - interval of time between two runs of the konnector (default: weekly)
 * @property {String} [icon] - path to the icon for the cozy-home
 * @property {string[]} [langs] - available languages (may differ from local)
 * @property {object} [locales] - an object with language slug as property, each name property is an object of localized informations
 * @property {String} [language] - konnector development language used (ex: node)
 * @property {String} [manifest_version] - current manifest version number
 * @property {String[]} [measures] - list of message identifiers, which can be used to display information in known zones
 * @property {String} name - name of the konnector
 * @property {String} [name_prefix] - prefix to display with the name
 * @property {object} [oauth] - object containing oAuth information, like scope
 * @property {object} [parameters] - additional parameters which should be passed to the konnector
 * @property {object} [partnership] - object to provide informations about a partnership related to the konnector
 * @property {object} [permissions] - map of permissions needed by the konnector
 * @property {String[]} [qualification_labels] - list of one or more cozy-client qualification labels that the connector will associate with the files it retrieves
 * @property {String[]} [screenshots] - 	an array of paths to the screenshots of the konnector (paths in the build)
 * @property {String} slug - slug of the konnector
 * @property {String} state -	installation state of the konnector
 * @property {String} [source] - where the files of the konnector can be downloaded (default: build branch)
 * @property {object} [terms] - object defining properties for terms that need to be displayed/accepted by the user when installing the konnector
 * @property {number[]} [time_interval] - list of two values, first is the interval start hour, second is the interval end hour (ex: [15, 21]) based on GMT time zone
 * @property {String} type - type of application (konnector or webapp)
 * @property {String} [vendor_link] - Store the installation state of the konnector
 * @property {String} version - current version number of the konnector
 * @typedef {CozyClientDocument & KonnectorsDocument} IOCozyKonnector - An io.cozy.konnectors document
 */
/**
 * @typedef {Object} Developer - name and url for the developer
 * @property {string} name
 * @property {string} url
 */
/**
 * @typedef {Object} Intent - (application specific) a list of intents provided by this app
 * @property {string} action
 * @property {string[]} type
 * @property {string} href
 */
/**
 * @typedef {Object} Locale - an object with language slug as property, each name property is an object of localized informations
 * @property {string} long_description
 * @property {string[]} screenshots
 * @property {string} short_description
 */
/**
 * @typedef {Object} Permission - a map of permissions needed by the app
 * @property {string} type
 * @property {string} [description]
 * @property {string[]} [verbs]
 * @property {string} [selector]
 * @property {string[]} [values]
 */
/**
 * @typedef {Object} Route - (application specific) a map of routes for the app
 * @property {string} folder
 * @property {string} index
 * @property {boolean} public
 */
/**
 * @typedef {Object} Service - (application specific) a map of the services associated with the app (see cozy-stack services doc for more details)
 * @property {string} type
 * @property {string} file
 * @property {string} [debounce]
 * @property {string} trigger
 * @property {string} trigger_id
 */
/**
 * @typedef {Object} Terms - 	an object defining properties for terms that need to be displayed/accepted by the user when installing the application
 * @property {string} url
 * @property {string} version
 */
/**
 * @typedef {Object} AcceptDocumentsFromFlagship - The acceptance document details from cozy-flagship.
 * @property {string[]} accepted_mime_types
 * @property {number} max_number_of_files
 * @property {number} max_size_per_file_in_MB
 * @property {string} route_to_upload - The route provided by the cozy-app to trigger the upload user flow
 */
/**
 * @typedef {Object} AppsDocument
 * See https://docs.cozy.io/en/cozy-doctypes/docs/io.cozy.apps/
 *
 * @property {AcceptDocumentsFromFlagship} [accept_documents_from_flagship] - The acceptance document details from flagship.
 * @property {boolean} [accept_from_flagship] - Whether to accept file upload from cozy-flagship.
 * @property {string[]} categories - array of categories for your apps (see authorized categories), it will be ['others'] by default if empty
 * @property {string} checksum
 * @property {string} [client_url_flag] - (standalone apps) name of the flag holding the URL of the app
 * @property {string} created_at
 * @property {Developer} developer - name and url for the developer
 * @property {string} editor - the editor’s name to display on the cozy-bar
 * @property {string} icon - path to the icon for the home
 * @property {Intent[]} intents - (application specific) a list of intents provided by this app
 * @property {string[]} langs - 	Languages available in the app
 * @property {string} licence - the SPDX license identifier
 * @property {{ related?: string }} [links] - links returned by cozy-stack with the app, `related` being the URL of the app
 * @property {Object.<string, Locale>} locales - an object with language slug as property, each name property is an object of localized informations
 * @property {string} name - the name to display on the home
 * @property {string} name_prefix - the prefix to display with the name
 * @property {null} notifications
 * @property {Object.<string, Permission>} permissions - a map of permissions needed by the app
 * @property {Object.<string, Route>} routes - (application specific) a map of routes for the app
 * @property {string[]} screenshots - an array of paths to the screenshots of the application
 * @property {Object.<string, Service>} services - 	(application specific) a map of the services associated with the app
 * @property {string} slug - the default slug that should never change (alpha-numeric lowercase)
 * @property {string} source - where the files of the app can be downloaded
 * @property {boolean} [standalone] - whether the app is a standalone app, whose URL is given by the flag named in client_url_flag
 * @property {string} state
 * @property {Terms} terms - an object defining properties for terms that need to be displayed/accepted by the user when installing the application
 * @property {"webapp"} type - type of application
 * @property {string} updated_at
 * @property {string} version - the current version number
 * @typedef {CozyClientDocument & AppsDocument} IOCozyApp - An io.cozy.apps document
 */
/**
 * @typedef {object} TriggersDocument
 * @property {String} [_id] - document identifier
 * @property {String} type - type of the trigger. Can be "at", "cron", "event", "every", "in", "webhook", "client"
 * @property {String} worker - type of worker. Can be "konnector" or "sendmail"
 * @property {object} message - Parameters to pass to the the worker. For example, when the worker is set to konnector, message contains the related konnector and the related account.
 * @property {IOCozyAccount['id']} [message.account] - Id of the account associated to this trigger, if any
 * @property {IOCozyKonnector['slug']} [message.konnector] - Slug of the konnector associated to this trigger, if any
 * @property {IOCozyFolder['_id']} [message.folder_to_save] - Id of the destination folder of the konnector associated to this trigger, if any
 * @property {String} [message.Data] - Legacy, same message data but encoded in base64 json string
 * @property {TriggerState} [current_state] - state of the last executed jobs related to this trigger
 * @property {String} [arguments] - Arguments related to the type attribute. For example it's a cron configuration when the type is set to @cron.
 * @typedef {CozyClientDocument & TriggersDocument} IOCozyTrigger - An io.cozy.triggers document
 */
/**
 * @typedef {object} TriggerState
 * @property {'queued'|'running'|'done'|'errored'} status - Global status of the trigger
 * @property {String} last_success - Date  of the last job in success
 * @property {String} last_successful_job_id - ID of the last job in success
 * @property {String} last_execution - Date of the last executed job
 * @property {String} last_executed_job_id - ID of the last executed job
 * @property {String} last_failure - Date of the last job in failure
 * @property {String} last_failed_job_id - ID of the last job in failure
 * @property {String} last_manual_execution - Date of the last job manually executed
 * @property {String} last_manual_job_id - ID of the last job manually executed
 * @property {String} last_error - Content of the last error
 */
/**
 * A collection of cozy-stack-client: an instance of its `DocumentCollection` class, or of the class
 * dedicated to the doctype (`FileCollection`, `PermissionCollection`…). cozy-stack-client does not
 * provide types, so its methods are not described.
 *
 * @typedef {Record<string, any>} DocumentCollection
 */
/**
 * Response of a query, following the JSON-API format
 *
 * @typedef {object} QueryResult
 * @property {any} data - The document, or the array of documents, matching the query (`null` when a single document is not found)
 * @property {Array<any>} [included] - Documents related to the ones in `data` (i.e. the files referenced by a document)
 * @property {{ count?: number, [key: string]: any }} [meta] - Meta information, like the total number of documents matching the query
 * @property {Record<string, any>} [links] - Links sent by cozy-stack with the response, like the pagination links
 * @property {boolean} [next] - Whether there are more documents to fetch
 * @property {number} [skip] - Number of documents skipped by the query
 * @property {string} [bookmark] - Bookmark to use to fetch the next documents
 * @property {Record<string, any>} [execution_stats] - Execution statistics of the query, when requested
 */
/**
 * Methods that a link can implement to be notified by the client
 *
 * @typedef {object} LinkHooks
 * @property {(client: import('./CozyClient').default) => any} [registerClient] - Called when the link is set on a client
 * @property {() => any} [onLogin] - Called (and awaited) when the client logs in
 */
/**
 * A link of the client: an instance of `CozyLink` or of one of its subclasses (`StackLink`, `PouchLink`…)
 *
 * @typedef {import('./links/CozyLink').default & LinkHooks} Link
 */
/**
 * A function given in place of a link: the client wraps it in a `CozyLink`, of which it becomes
 * the `request` method
 *
 * @typedef {(operation: any, options: any, result: any, forward: any) => any} LinkHandler
 */
/**
 * A redux store, like the one made by `createStore` of redux. The types of its state and of its
 * actions belong to the application, so they are not described.
 *
 * @typedef {import('redux').Store<any, any>} ReduxStore
 */
/**
 * A token for the cozy-stack: a string, or an `AppToken`/`AccessToken` of cozy-stack-client
 * (OAuth clients also accept the token as a plain object)
 *
 * @typedef {string|object} Token
 */
/**
 * A document whose relationships have been resolved: for each relationship of its schema, the
 * attribute named after the relationship holds the association (`HasMany`, `HasOne`…)
 *
 * @typedef {CozyClientDocument & Record<string, any>} HydratedDocument
 */
/**
 * Response of a link to a query
 *
 * @typedef {QueryResult} ClientResponse
 */
/**
 * A mutation, as the `Mutations` helpers build it: its `mutationType` and the
 * documents or the references it applies to
 *
 * @typedef {{ mutationType: string, [key: string]: any }} Mutation
 */
/**
 * An app or konnector manifest, as returned by cozy-stack or by the registry.
 * Only the attributes read by `models/manifest` are described, the other ones are kept untouched.
 *
 * - `categories`: list of categories
 * - `category`: legacy single category, replaced by `categories`
 * - `name`: name of the app (legacy manifests have an object with the name in english)
 * - `available_version`: version available for an update
 * - `latest_version`: latest version published on the registry
 * - `fields`: konnector fields
 *
 * @typedef {{
 *   [key: string]: any;
 *   categories?: string[];
 *   category?: string;
 *   name?: string | { en: string };
 *   available_version?: string;
 *   latest_version?: string | object;
 *   fields?: ManifestFields;
 * }} Manifest
 */
/**
 * A manifest normalized by `sanitize` of `models/manifest`.
 * Only the attributes changed by the normalization are described, the other ones are kept untouched.
 *
 * - `categories`: list of authorized categories, ['others'] by default
 * - `name`: name of the app
 * - `availableVersion`: version available for an update (`available_version` in the manifest)
 * - `latestVersion`: latest version published on the registry (`latest_version` in the manifest)
 * - `fields`: sanitized konnector fields
 *
 * @typedef {{
 *   [key: string]: any;
 *   categories: string[];
 *   name?: string;
 *   availableVersion?: string;
 *   latestVersion?: string | object;
 *   fields?: ManifestFields;
 * }} SanitizedManifest
 */
/**
 * @typedef {Object} ManifestField
 * @property {String} [type] - field type : can be "text" or "hidden" or "date" or "dropdown" or "password"
 * @property {String} [role] - field role : with "identifier" value
 * @property {Boolean} [required] - is the field required or not
 * @property {Boolean} [isRequired] - is the field required or not (legacy)
 * @property {Boolean} [encrypted] - encrypted value of the field (legacy)
 */
/**
 * @typedef {object} CozyState
 * @property {DocumentsStateSlice} documents
 * @property {QueriesStateSlice} queries
 */
/**
 * @typedef {object} CozyStore
 * @property {CozyState} cozy
 */
/**
 * @typedef {{
 *   [key: string]: ManifestField;
 * }} ManifestFields
 */
/**
 * An instance of the deprecated cozy-client-js
 *
 * @typedef {object} OldCozyClient
 * @property {string} [_url] - URL of the Cozy
 * @property {{ token: string }} [_token] - Token of a cookie-based instance
 * @property {boolean} [_oauth] - Whether the instance is an OAuth one
 * @property {() => Promise<{ client: object, token: Record<string, any> }>} [authorize] - Resolves with the credentials of an OAuth instance: its OAuth client and its token
 */
/**
 * Environment variables, like `process.env`.
 * Only the variables read by `CozyClient.fromEnv` are described.
 *
 * - `COZY_URL`: URL of the Cozy
 * - `COZY_CREDENTIALS`: token of the Cozy, or the OAuth credentials serialized in JSON
 *
 * @typedef {{
 *   [key: string]: string | undefined;
 *   COZY_URL?: string;
 *   COZY_CREDENTIALS?: string;
 * }} NodeEnvironment
 */
/**
 * @typedef {"loading"|"loaded"|"pending"|"failed"} QueryFetchStatus
 */
/**
 * State of a query as it is saved in the store: `data` holds the ids of the documents, not the documents
 *
 * @typedef {Omit<QueryState, 'data'> & { data: Array<string> }} StoredQueryState
 */
/**
 * @typedef {Record<Doctype, StoredQueryState>} QueriesStateSlice
 */
/**
 * @typedef {Record<string, CozyClientDocument>} IndexedDocuments
 */
/**
 * @typedef {Record<Doctype, IndexedDocuments>} DocumentsStateSlice
 */
/**
 * @typedef {object} QueryStateWithoutData
 * @property {string} id
 * @property {QueryDefinition} definition
 * @property {QueryFetchStatus} fetchStatus
 * @property {boolean} isFetching
 * @property {number} lastFetch
 * @property {number} lastUpdate
 * @property {number} lastErrorUpdate
 * @property {Error} lastError
 * @property {boolean} hasMore
 * @property {number} count
 * @property {number} fetchedPagesCount
 * @property {string} bookmark
 * @property {object} [execution_stats]
 * @property {Array<string>} relationshipNames - The relationships names, used to check hydrated documents
 * @property {QueryOptions} [options]
 */
/**
 * @typedef {object} QueryStateData
 * @property {object|Array} data - Collection of hydrated documents
 */
/**
 * @typedef {object} QueryStateStoreData
 * @property {object|Array} storeData - Collection of store's documents
 */
/**
 * @typedef {QueryStateWithoutData & QueryStateData & QueryStateStoreData} QueryState
 */
/**
 * @typedef {object} AutoUpdateOptions
 * @property {boolean} [update] - Should documents be updated in the query (default: true)
 * @property {boolean} [add] - Should documents be added to the query (default: true)
 * @property {boolean} [remove] - Should documents be removed from the query (default: true)
 */
/**
 * @typedef {object} QueryOptions
 * @property {string} [as] - Name of the query
 * @property {string} [driveId] - Shared-drive scope for io.cozy.files queries; equivalent to sharingById()
 * @property {Function} [fetchPolicy] - Fetch policy to bypass fetching based on what's already inside the state. See "Fetch policies"
 * @property {AutoUpdateOptions} [autoUpdate] - Options for the query auto update
 * @property {string} [update] - Does not seem to be used
 * @property {Function} [onError] - Callback when the query is errored
 * @property {boolean} [enabled=true] - If set to false, the query won't be executed
 * @property {boolean} [backgroundFetching] - If set to true, when the fetchStatus has already been loaded, it won't be updated during future fetches. Instead, a `isFetching` attribute will be used to indicate when background fetching is started.
 * @property {boolean} [hydrated=true] - Whether documents should be returned already hydrated
 * @property {boolean} [singleDocData] - If true, the "data" returned will be
 * a single doc instead of an array for single doc queries. Defaults to false for backward
 * compatibility but will be set to true in the future.
 * @property {boolean} [executeFromStore=false] - If set to true, the query will be run directly on the current store's state
 * @property {boolean} [forceStack] - Deprecated: use forceLink:'stack'. Executes the query through StackLink only.
 * @property {string} [forceLink] - Route this query exclusively to the link whose name matches (e.g. 'dataproxy').
 */
/**
 * @typedef {object} Query
 * @property {QueryDefinition} definition
 * @property {QueryOptions} options
 */
/**
 * @typedef {object} FetchMoreAble
 * @property {Function} fetchMore
 */
/**
 * @typedef {object} FetchAble
 * @property {Function} fetch
 */
/**
 * @typedef {QueryState & FetchMoreAble & FetchAble} UseQueryReturnValue
 */
/**
 * @typedef {object} UseMutationWithoutMutate
 * @property {QueryFetchStatus} mutationStatus - Status of the current mutation
 * @property {object} [error] - Error if the mutation failed
 * @property {object} [data] - Data return after the mutation
 */
/**
 * @typedef {object} UseMutationMutate
 * @property {Function} mutate - Function to save the document
 */
/**
 * @typedef {UseMutationWithoutMutate & UseMutationMutate} UseMutationReturnValue
 */
/**
 * Update the setting with corresponding value and save it.
 *
 * @template {string} T
 *
 * @callback SaveSettingsFunction
 * @param {Partial<Record<T, any>>} items - The new setting's value
 */
/**
 * @template {string} T
 * @typedef {object} UseSettingsReturnValue
 * @property {Record<T, any> | undefined} values - The setting's value
 * @property {SaveSettingsFunction<T>} save - Function to edit the setting
 * @property {QueryStateWithoutData} query - Function to edit the setting
 * @property {UseMutationWithoutMutate} mutation - Status of the current mutation
 */
/**
 * A reference to a document
 *
 * @typedef {object} ReferencedByRelationship
 * @property {RelationshipParent} [parent]
 * @property {ReferencedBy} [referenced_by]
 */
/**
 * @typedef {object} RelationshipParent
 * @property {{related: string}} links
 * @property {Reference} [data]
 */
/**
 * @typedef {object} ReferencedBy
 * @property {{self: string}} links
 * @property {Reference[]|null} data
 */
/**
 * A reference to a document
 * https://docs.cozy.io/en/cozy-doctypes/docs/io.cozy.files/#references
 *
 * @typedef {object} Reference
 * @property {string} id - id of the document
 * @property {string} type - doctype of the document
 */
/**
 * @typedef {Record<string, Array<Reference>>} ReferenceMap
 */
/**
 * @typedef {object} MutationOptions
 * @property {string} [driveId] - Shared drive scope for io.cozy.files creation through StackLink only
 * @property {string} [forceLink] - Use 'stack' for online-only file creation when an offline link is configured
 * @property {boolean} [forceStack] - Deprecated: use forceLink:'stack' instead
 * @property {string} as - Mutation id
   @property  {Function} update - Function to update the document
 * @property {Object.<string, Function>} updateQueries - Query update functions indexed by query id
 */
/**
 * @typedef {object} UpdatedByApp
 * @property {string} slug - Slug of the app that updated the document
 * @property {string} date - Date of the update
 * @property {number} version - Version of the app that updated the document
 */
/**
 * @typedef {object} CozyMetadata
 * @property {number} [doctypeVersion] - Version of the doctype
 * @property {number} [metadataVersion] - Version of the metadata
 * @property {string} [createdAt] - Date of creation
 * @property {string} [createdByApp] - Slug of the app that created the document
 * @property {string} [createdByAppVersion] - Version of the app that created the document
 * @property {string} [updatedAt] - Date of the last update
 * @property {UpdatedByApp[]} [updatedByApps] - List of apps that updated the document
 * @property {string} [sourceAccount] - Id of the account associated to the document
 * @property {string} [sourceAccountIdentifier] - Identifier of the source account
 * @property {boolean} [favorite] - Whether the document is marked as favorite
 */
/**
 * @typedef {object} UploadedBy
 * @property {string} slug - The slug of the application that has made the upload
 * @property {string} version - The version number of this application
 */
/**
 * @typedef {object} CozyMetadataFile - Extra fields inside cozyMetadata only for io.cozy.files documents
 * @property {string} [createdOn] - The instance URL on which the file has created (useful if the file is shared between several cozy instances)
 * @property {string} [uploadedAt] - The server date/time of the last upload (when the content was changed)
 * @property {string} [uploadedOn] - The instance URL on which the file content was changed the last time
 * @property {UploadedBy[]} [uploadedBy] - Information on which app has made the last upload
 */
/**
 * @typedef {object} CozyClientDocumentMeta - Meta object as specified by JSON-API (https://jsonapi.org/format/#document-meta)
 * @property {string} [rev] - Current revision of the document
 */
/**
 * @typedef {object} CozyClientDocument - A document
 * @property {string} [_id] - Id of the document
 * @property {string} [id] - Id of the document
 * @property {string} [_type] - Type of the document
 * @property {string} [_rev] - Current revision of the document
 * @property {boolean} [_deleted] - When the document has been deleted
 * @property {ReferencedByRelationship} [relationships] - Relationships of the document
 * @property {Reference[]} [referenced_by] - referenced by of another document
 * @property {CozyMetadata} [cozyMetadata] - Cozy Metadata
 * @property {CozyClientDocumentMeta} [meta] - Pouch Metadata
 * @property {boolean} [cozyLocalOnly] - When true the document should NOT be replicated to the remote database
 * @property {string} [driveId] - Id of a shared drive, only for shared io.cozy.files
 */
/**
 * Metadata on io.cozy.files documents
 *
 * This is a first step, to continue
 *
 * Filled according to:
 * https://docs.cozy.io/en/cozy-doctypes/docs/io.cozy.files_metadata/
 * https://docs.cozy.io/en/cozy-doctypes/docs/io.cozy.notes/
 *
 * @typedef {object} FileMetadata - A io.cozy.files document's metadata
 * @property {object} [content] - The Note's content. See https://prosemirror.net/docs/ref/#model for more informations
 * @property {object} [schema] - the schema used by prosemirror (with notes and marks serialized as arrays to preserve the order).
 * @property {string} [title] - the initial title of the note (that will also be used for the file name)
 * @property {string} [description] - A brief description of the file
 * @property {number} [version] - Number of a note
 * @property {Qualification} [qualification] - Qualification of the file
 * @property {string} [country] - Country of the paper
 * @property {string} [expirationDate] - Expiration date of the paper
 * @property {string} [referencedDate] - Reference date of the paper
 * @property {string} [noticePeriod] - Notice period of the paper, in days
 * @property {string} [datetime] - Image EXIF date, if relevant
 * @property {string} [instanceName] - Name of the instance
 * @property {object} [target] - Information of the target of the shortcut
 * @property {string} [target.title] - The title of the application to which the shortcut redirects
 * @property {string} [target.category] - The category of the application
 * @property {string} [icon] - Shortcut icon (base64 encoded image or svg binary if mimetype is not present)
 * @property {string} [iconMimeType] - Shortcut icon mimetype
 * @property {string} [externalId] - An external Id, typically used for external apps
 * @property {object} [externalDataSource] - Additional information to maintain link with external data source
 * @property {string} [externalDataSource.source] - The space to which the application belongs
 * @property {string} [externalDataSource.creator] - The creator of the data source
 */
/**
 * @typedef {object} FileDocument - An io.cozy.files document
 * @property {string} _id - Id of the file
 * @property {string} _rev - Rev of the file
 * @property {FilesDoctype} _type - Doctype of the file
 * @property {string} dir_id - Id of the parent folder
 * @property {string} [path] - Path of the file
 * @property {string} name - Name of the file
 * @property {FileMetadata} metadata - Metadata of the file
 * @property {string} type - Type of the file
 * @property {string} class - Class of the file
 * @property {string} mime - Mime of the file
 * @property {boolean} executable - Whether or not the file is executable
 * @property {boolean} encrypted - Whether or not the file is client-side encrypted
 * @property {string} created_at - Creation date of the file
 * @property {string} updated_at - Last modification date of the file
 * @property {number} size - Size of the file, in bytes
 * @property {boolean} trashed - Whether the folder is in the trash
 * @property {CozyMetadata & CozyMetadataFile} [cozyMetadata] - Cozy Metadata
 * @typedef {CozyClientDocument & FileDocument} IOCozyFile - An io.cozy.files document
 */
/**
 * @typedef {object} FolderDocument - An io.cozy.files document
 * @property {string} _id - Id of the folder
 * @property {string} dir_id - Parent folder
 * @property {FilesDoctype} _type - Doctype of the folder
 * @property {string} name - Name of the folder
 * @property {object} metadata - Metadata of the folder
 * @property {object} type - Type of the folder
 * @property {string} path - Folder path
 * @typedef {CozyClientDocument & FolderDocument} IOCozyFolder - An io.cozy.files document
 */
/**
 * @typedef {object} NextcloudFile - An io.cozy.remote.nextcloud document after normalization
 * @property {string} _id - Id of the file
 * @property {string} id - Id of the file
 * @property {NextcloudFilesDoctype} _type - Doctype of the folder
 * @property {string} name - Name of the file
 * @property {string} path - Path to the file
 * @property {number} size - Size of the file, in bytes
 * @property {string} parentPath - Path to the folder containing the file
 * @property {string} [restore_path] - Old path when the file is in the trash
 * @property {'file'|'directory'} type - Type of the file
 * @property {string} updated_at - Last modification date of the file
 * @property {object} cozyMetadata - Mime of the file
 * @property {string} cozyMetadata.sourceAccount - Id of the io.cozy.account associated to the Nextcloud
 * @property {{self: string}} links - Links to the file into nextcloud server
 */
/**
 * @typedef {object} OAuthClientDocument - An io.cozy.oauth.clients document
 * @property {string} _id - Id of the client
 * @property {OAuthClientsDoctype} _type - Doctype of the client
 * @property {string} software_id
 * @property {string} software_version
 * @property {string} client_id
 * @property {string} client_name
 * @property {string} client_kind
 * @property {string} client_uri
 * @property {string} logo_uri
 * @property {string} policy_uri
 * @property {string} notification_platform
 * @property {string} notification_device_token
 * @property {Array<String>} redirect_uris
 * @typedef {CozyClientDocument & OAuthClientDocument} IOCozyOAuthClient - An io.cozy.oauth.clients document
 */
/**
 * @typedef {object} ContactName
 * @property {string} [familyName] - The family name (example: "House")
 * @property {string} [givenName] - The given name (example: "Gregory")
 * @property {string} [additionalName] - The additional name (example: "J.")
 * @property {string} [namePrefix] - The name prefix (example: "Dr.")
 * @property {string} [nameSuffix] - The name suffix (example: "III")
 */
/**
 * @typedef {object} ContactEmail
 * @property {string} address - Email address
 * @property {string} [type] - A user-provided localized type (example: `"Personal"`, `"Professional"`, `"Other"`)
 * @property {'work'|'home'} [label] - A keyword to identify the type, must be `work|home`
 * @property {boolean} [primary] - Indicates a preferred-use address
 */
/**
 * @typedef {object} ContactExtendedAddress
 * @property {string} [locality] - Locality name
 * @property {string} [building] - Building number
 * @property {string} [stairs] - Stairs number
 * @property {string} [floor] - Apartment floor
 * @property {string} [apartment] - Apartment number
 * @property {string} [entrycode] - Entry code
 */
/**
 * @typedef {object} ContactGeo
 * @property {Array<number>} [geo] - Coordinates of the address, must be [long, lat]
 * @property {"home"|"work"} [cozyCategory] - The category of the address type
 */
/**
 * @typedef {object} ContactAddress
 * @property {string} [id] - Id of the address
 * @property {string} [street] - Street name
 * @property {string} [pobox] - P.O Box number
 * @property {string} [city] - City name
 * @property {string} [region] - Region name
 * @property {string} [number] - Lane number
 * @property {string} [code] - Postal code
 * @property {string} [postcode] - Postal code, in the address format written by the connectors
 * @property {string} [country] - Country name
 * @property {string} [type] - A user-provided localized type (example: `"Personal"`, `"Professional"`, `"Other"`)
 * @property {'work'|'home'} [label] - A keyword to identify the type, must be `work|home`
 * @property {boolean} [primary] - Indicates a preferred-use address
 * @property {ContactExtendedAddress} [extendedAddress]
 * @property {string} [formattedAddress] - Unstructured version of the address
 * @property {ContactGeo} [geo]
 */
/**
 * @typedef {object} ContactPhone
 * @property {string} number - Phone number
 * @property {string} [type] - A user-provided localized type (example: `"Personal"`, `"Professional"`, `"Other"`), could be provided by Contacts app too as `voice|fax|cell`
 * @property {'work'|'home'} [label] - A keyword to identify the type, must be `work|home`
 * @property {boolean} [primary] - Indicates a preferred-use number
 *
 */
/**
 * @typedef {object} ContactCozy
 * @property {string} url
 * @property {string} [type] - A user-provided localized type (example: `"Personal"`, `"Professional"`, `"Other"`)
 * @property {'work'|'home'} [label] - A keyword to identify the type, must be `work|home`
 * @property {boolean} [primary] - Indicates a preferred-use instance
 *
 */
/**
 * @typedef {object} ContactMetadata
 * @property {boolean} cozy - Whether the contact has been created by cozy
 * @property {object} google - Google metadata
 * @property {number} version - Used for migrations. Current version is 1
 *
 */
/**
 * @typedef {object} ContactDocument
 * @property {object} indexes - Used to sort contacts in different ways
 * @property {string} indexes.byFamilyNameGivenNameEmailCozyUrl - Index for sorting
 * @property {string} displayName - Displayed name in cozy applications
 * @property {string} [fullname] - Unstructured representation of the name (example: "Dr. Gregory House, M.D.")
 * @property {ContactName} [name] - Structured representation of the name
 * @property {string} [birthday] - Birthday (example: "1959-05-15")
 * @property {'male'|'female'} [gender] - Gender (example: "female")
 * @property {string} [note] - Note
 * @property {Array<ContactEmail>} [email] - Email addresses
 * @property {Array<ContactAddress>} [address] - Addresses
 * @property {Array<ContactPhone>} [phone] - Phone numbers
 * @property {Array<ContactCozy>} [cozy] - Cozy instances
 * @property {string} [url] - Cozy instance url (deprecated)
 * @property {string} company - Company
 * @property {string} jobTitle - Job title
 * @property {boolean} [trashed] - true if the contact is marked for removal and will be deleted soon (e.g. after remote deletion is confirmed)
 * @property {boolean} me - Whether the contact matches the cozy owner (defaults to false)
 * @property {Array<string>} [nationalities] - 2-letter iso3166 country codes (can be set in io.cozy.identities for legal reasons in Banks)
 * @property {string} [birthcity] - City of birth of a contact (can be set in io.cozy.identities for legal reasons in Banks)
 * @property {string} [birthcountry] - Country of birth of a contact (can be set in io.cozy.identities for legal reasons in Banks)
 * @property {ContactMetadata} metadata - Previous metadata information
 * @typedef {CozyClientDocument & ContactDocument} IOCozyContact - An io.cozy.contacts document
 */
/**
 * @typedef {object} ClientError
 * @property {string} [status]
 */
/**
 * @typedef FilePlugin
 * @property {object} [externalDataDirectory]
 * @property {object} [cacheDirectory]
 * @property {object} [externalCacheDirectory]
 * @property {object} [dataDirectory]
 */
/**
 * @typedef InAppBrowser
 * @property {Function} open
 */
/**
 * @typedef {object} AppMetadata
 * @property {string} [slug] - slug of the application/konnector which created this data
 * @property {string} [version] - version of the application/konnector which created this data
 * @property {string} [sourceAccount] - id of the account associated to the konnector which created this data
 * @property {string} [sourceAccountIdentifier] - source account identifier account associated to the konnector which created this data
 */
/**
 * @typedef {object} ClientCapabilities
 * @property {boolean} [can_auth_with_oidc] - Whether OIDC login is possible with this Cozy
 * @property {boolean} [can_auth_with_password] - Whether password login is possible with this Cozy
 * @property {boolean} [can_auth_with_magic_links] - Whether magic-link login is possible with this Cozy
 * @property {boolean} [file_versioning] - Whether file versioning is active on this Cozy
 * @property {boolean} [flat_subdomains] - Whether the stack has been configured to use flat subdomains
 * @description Read more about client capabilities here https://docs.cozy.io/en/cozy-stack/settings/#get-settingscapabilities.
 */
/**
 * @typedef {object} CouchDBDocument - A document
 * @property {string} _id - Id of the document
 * @property {string} _rev - Current revision of the document
 * @property {boolean} [_deleted] - When the document has been deleted
 * @property {object} [relationships] - Relationships of the document
 */
/**
 * @typedef {object} CouchDBBulkResult - An item of the CouchDB bulk docs response
 * @property {boolean} ok
 * @property {string} id
 * @property {string} rev
 * @property {string?} [error] - Name of the error, when the document could not be saved
 * @property {string?} [reason] - Reason of the error, when the document could not be saved
 */
/**
 * @typedef {Array<string>|string} ViewKey
 * @typedef {string} DocId
 * @typedef {[ViewKey, DocId]} CouchDBViewCursor
 */
/**
 * @typedef {object} Theme
 * @property {string} id
 * @property {string} label
 * @property {string} icon
 * @property {Array<QualificationAttributes>} items
 * @property {Array<string>} [defaultItems]
 *
 * @typedef {Array<Theme>} ThemesList
 *
 * @typedef {'identity'|'family'|'work_study'|'health'|'home'|'transport'|'finance'|'invoice'|'others'} ThemesLabels
 */
/**
 * @typedef {object} QualificationAttributes
 * @property {string} label
 * @property {string} [purpose]
 * @property {string} [sourceCategory]
 * @property {string} [sourceSubCategory]
 * @property {Array<string>} [subjects]
 */
/**
 * @typedef {'identity_photo'|'national_id_card'|'passport'|'residence_permit'|'family_record_book'|'birth_certificate'|'driver_license'|'other_identity_document'|'citizen_registration_certificate'|'personal_sporting_licence'|'electoral_card'|'note_identity_document'} IdentityLabel
 *
 * @typedef {'family_record_book'|'birth_certificate'|'wedding'|'pacs'|'divorce'|'large_family_card'|'caf'|'other_family_document'|'payment_proof_family_allowance'|'single_parent_benefit'|'note_family_document'|'person_insurance'} FamilyLabel
 *
 * @typedef {'diploma'|'work_contract'|'pay_sheet'|'unemployment_benefit'|'pension'|'gradebook'|'student_card'|'resume'|'motivation_letter'|'other_work_document'|'work_disability_recognition'|'school_attendance_certificate'|'employment_center_certificate'|'school_insurance_certificate'|'note_work_document'|'expense_claim'} WorkStudyLabels
 *
 * @typedef {'health_certificate'|'health_book'|'national_health_insurance_card'|'health_insurance_card'|'prescription'|'health_invoice'|'national_health_insurance_right_certificate'|'work_disability_recognition'|'pregnancy_medical_certificate'|'other_health_document'|'note_health_document'} HealthLabels
 *
 * @typedef {'phone_invoice'|'isp_invoice'|'telecom_invoice'|'energy_invoice'|'water_invoice'|'other_invoice'|'house_sale_agreeement'|'building_permit'|'technical_diagnostic_record'|'lease'|'rent_receipt'|'house_insurance'|'work_quote'|'work_invoice'|'other_house_document'|'unfit_for_habitation_declaration'|'accommodation_proof'|'note_house_document'|'real_estate_insurance'|'condition_report'} HomeLabels
 *
 * @typedef {'driver_license'|'vehicle_registration'|'car_insurance'|'mechanic_invoice'|'transport_invoice'|'other_transport_document'|'transport_card'|'note_transport_document'} TransportLabels
 *
 * @typedef {'fine'|'tax_certificate'|'tax_return'|'tax_notice'|'tax_timetable'|'pay_sheet'|'receipt'|'other_tax_document'|'bank_details'|'bank_statement'|'loan_agreement'|'other_bank_document'|'payment_proof_family_allowance'|'other_revenue'|'single_parent_benefit'|'real_estate_tax'|'note_finance'|'expense_claim'} FinanceLabels
 *
 * @typedef {'phone_invoice'|'isp_invoice'|'telecom_invoice'|'energy_invoice'|'water_invoice'|'appliance_invoice'|'web_service_invoice'|'restaurant_invoice'|'work_invoice'|'transport_invoice'|'health_invoice'|'other_invoice'|'note_invoice'|'expense_claim'|'energy_contract'|'grocery_invoice'} InvoiceLabels
 *
 * @typedef {'personal_sporting_licence'|'other_activity_document'|'fidelity_card'|'note_activity_document'} ActivityLabels
 *
 * @typedef {'other_administrative_document'|'note_other'} OthersLabels
 *
 * @typedef {IdentityLabel|FamilyLabel|WorkStudyLabels|HealthLabels|HomeLabels|TransportLabels|FinanceLabels|InvoiceLabels|ActivityLabels|OthersLabels} ItemsLabels
 */
/**
 * @typedef {'national_id_card'|'other_identity_document'|'resume'|'work_disability_recognition'} iconPeopleLabels
 *
 * @typedef {'employment_center_certificate'|'motivation_letter'|'other_work_document'|'school_attendance_certificate'|'school_insurance_certificate'|'student_card'|'unemployment_benefit'|'work_contract'} iconWorkLabels
 *
 * @typedef {'fine'} iconJusticeLabels
 *
 * @typedef {'residence_permit'} iconGlobeLabels
 *
 * @typedef {'passport'} iconPlaneLabels
 *
 * @typedef {'identity_photo'} iconImageLabels
 *
 * @typedef {'fidelity_card'|'grocery_invoice'} iconShopLabels
 *
 * @typedef {'electoral_card'} iconGouvLabels
 *
 * @typedef {'diploma'|'gradebook'} iconSchoolLabels
 *
 * @typedef {'birth_certificate'} iconChildLabels
 *
 * @typedef {'receipt'} iconEmailLabels
 *
 * @typedef {'appliance_invoice'} iconLaudryLabels
 *
 * @typedef {'accommodation_proof'|'building_permit'|'condition_report'|'house_insurance'|'house_sale_agreeement'|'lease'|'mechanic_invoice'|'other_house_document'|'real_estate_insurance'|'rent_receipt'|'technical_diagnostic_record'|'unfit_for_habitation_declaration'|'work_invoice'|'work_quote'} iconHomeLabels
 *
 * @typedef {'loan_agreement'|'other_revenue'|'pay_sheet'|'payment_proof_family_allowance'|'pension'} iconBenefitLabels
 *
 * @typedef {'other_bank_document'} iconEuroLabels
 *
 * @typedef {'bank_details'} iconBankCheckLabels
 *
 * @typedef {'other_administrative_document'|'other_tax_document'|'real_estate_tax'|'tax_certificate'|'tax_notice'|'tax_return'|'tax_timetable'} iconBankLabels
 *
 * @typedef {'car_insurance'|'driver_license'|'other_transport_document'|'transport_card'|'transport_invoice'|'vehicle_registration'} iconCarLabels
 *
 * @typedef {'energy_contract'|'energy_invoice'} iconLightningLabels
 *
 * @typedef {'isp_invoice'|'telecom_invoice'|'web_service_invoice'} iconTelecomLabels
 *
 * @typedef {'phone_invoice'} iconTelephoneLabels
 *
 * @typedef {'water_invoice'} iconWaterLabels
 *
 * @typedef {'expense_claim'} iconRemboursementLabels
 *
 * @typedef {'restaurant_invoice'} iconRestaurantLabels
 *
 * @typedef {'other_invoice'} iconBillLabels
 *
 * @typedef {'caf'|'citizen_registration_certificate'|'divorce'|'family_record_book'|'large_family_card'|'other_family_document'|'pacs'|'single_parent_benefit'|'wedding'} iconTeamLabels
 *
 * @typedef {'other_activity_document'|'personal_sporting_licence'} iconFitnessLabels
 *
 * @typedef {'health_book'|'health_certificate'|'health_insurance_card'|'health_invoice'|'national_health_insurance_card'|'national_health_insurance_right_certificate'|'other_health_document'|'person_insurance'|'pregnancy_medical_certificate'|'prescription'} iconHeartLabels
 *
 * @typedef {'bank_statement'} iconExchangeLabels
 *
 * @typedef {'note_activity_document'|'note_family_document'|'note_finance'|'note_health_document'|'note_house_document'|'note_identity_document'|'note_invoice'|'note_transport_document'|'note_work_document'} iconFileTypeNoteLabels
 */
/**
 * @typedef {'bank-check'|'bank'|'benefit'|'bill'|'car'|'child'|'email'|'euro'|'exchange'|'file-type-note'|'fitness'|'globe'|'gouv'|'heart'|'home'|'image'|'justice'|'laudry'|'lightning'|'people'|'plane'|'remboursement'|'restaurant'|'school'|'shop'|'team'|'telecom'|'telephone'|'water'|'work'} IconQualificationLabels
 */
/**
 * @typedef {{ icon: IconQualificationLabels, labels: Array<string> }} iconLabelPairs
 */
/**
 * @typedef {object} DACCMeasure
 * See https://github.com/cozy/DACC
 *
 * @property {string} measureName - It must match an existing measure name on the DACC server
 * @property {string} startDate - Start of the aggregation period. Should be in YYYY-MM-DD format
 * @property {number} value - The measured value on the aggregation period
 * @property {string} createdBy - The slug of the app creating the measure
 * @property {object} group1 - Should be a {key: value} where the key is set in the measure definition.
 * @property {object} group2 - Should be a {key: value} where the key is set in the measure definition.
 * @property {object} group3 - Should be a {key: value} where the key is set in the measure definition.
 */
/**
 * @typedef {object} DACCAggregatesParams
 * See https://github.com/cozy/DACC
 *
 * @property {string} measureName - It must match an existing measure name on the DACC server
 * @property {string} startDate - Start of the aggregation period. Should be in YYYY-MM-DD format
 * @property {string} endDate - End of the aggregation period. Should be in YYYY-MM-DD format
 */
/**
 * @typedef {Array<DACCAggregate>} DACCAggregatesResponse
 * See https://github.com/cozy/DACC
 */
/**
 * @typedef {object} DACCAggregate
 * See https://github.com/cozy/DACC
 *
 * @property {string} measureName - The name of the measures aggregate
 * @property {string} startDate - The aggregation start date
 * @property {number} sum - The aggregate sum
 * @property {number} count - The aggregate count
 * @property {number} countNotZero - The aggregate count of values different from zero
 * @property {number} avg - The aggregate average
 * @property {number} min - The aggregate min
 * @property {number} max - The aggregate max
 * @property {number} std - The aggregate standard deviation
 *
 */
/**
 * @typedef {object} Coordinates
 * @property {number} lat - The latitude, in decimal degrees
 * @property {number} lon - The longitude, in decimal degrees
 */
/**
 * Receives the URL to present to the user as a parameter, and should return a promise that resolves with the URL the user was redirected to after accepting the permissions.
 *
 * @callback OpenURLCallback
 * @param {string} url - URL to present to the user
 */
/**
 * A session code generated by the cozy-stack that can be used to create a session
 *
 * More information: https://docs.cozy.io/en/cozy-stack/auth/#post-authsession_code
 *
 * @typedef {string} SessionCode
 */
/**
 * An object containing a code verifier and a code challenge that can be used in a
 * PKCE verification process
 *
 * More information: https://docs.cozy.io/en/cozy-stack/auth/#pkce-extension
 *
 * @typedef {object} PKCECodes
 * @property {string} [codeVerifier]
 * @property {string} [codeChallenge]
 */
/**
 * Subdomain type for a Cozy. Can be flat or nested subdomains
 *
 * Example of 'flat' domain: https://claude-notes.somedomain.fr
 * Example of 'nested' domain: https://notes.claude.somedomain.fr
 *
 * @typedef {'flat'|'nested'} SubdomainType
 */
/**
 * Represents the different parts of a deconstructed Cozy link
 *
 * @typedef {object} CozyLinkData
 * @property {string} cozyBaseDomain - The Cozy's domain (i.e. 'mycozy.cloud')
 * @property {string} cozyName - The Cozy's name (i.e. 'claude')
 * @property {string} [hash] - The link's path (i.e. '#/folder/SOME_FOLDER_ID')
 * @property {string} [pathname] - The link's path (i.e. '/public/')
 * @property {string} protocol - The link's protocol (i.e. 'https')
 * @property {string} [searchParams] - The link's searchParams (i.e. 'id=SOME_FOLDER_ID&sharecode=SOME_SHARECODE')
 * @property {string} slug - The link's slug (i.e. 'drive' or 'notes)
 */
/**
 * Represents the different parts of a deconstructed redirect link
 *
 * @typedef {object} RedirectLinkData
 * @property {string} slug - The redirect link's slug (i.e. 'drive')
 * @property {string} pathname - The redirect link's path (i.e. 'public')
 * @property {string} hash - The redirect link's path (i.e. '/folder/SOME_FOLDER_ID')
 */
/**
 * Represents available options of generateNewFileNameOnConflict method
 *
 * @typedef {object} ConflictOptions
 * @property {string} [delimiter] - Custom delimiter before the incremented number. Defaults to parenthesized copy counters.
 */
/**
 * Template to type useState
 *
 * @template T
 * @typedef {[T, import('react').Dispatch<import('react').SetStateAction<T>>]} useState
 */
/**
 * Represents the Cozy's instance parameters
 *
 * @typedef {object} InstanceData
 * @property {string} email - The email of the instance
 * @property {string} locale - The locale used on the server
 * @property {string} [public_name] - The public displayed name of the instance
 * @property {string} [uuid] - UUID associated with the instance
 * @property {string} [context] - The name of the context attached to the instance
 * @property {string} [default_redirection] - Redirect to a specific route after the login (format: 'appslug/#/path/to/route'). This value has priority over the Context's default_redirection
 * @property {boolean} [onboarding_finished] - Whether or not the onboarding is complete
 * @property {boolean} [password_defined] - Whether or not the Cozy has a password defined (i.e. may be false for OIDC instances)
 * @property {'basic' | 'two_factor_mail'} [auth_mode] - Authentication type (basic or 2FA)
 * @property {string} [oidc_id] - An identifier to check authentication from OIDC
 * @property {string} [tos] - Terms of Service signed version
 * @property {string} [tos_latest] - Terms of Service latest version
 * @property {string} [legal_notice_url] - URL of the legal notice (given by cozy-stack)
 */
/**
 * Represents the Cozy's instance parameters
 *
 * @typedef {object} Instance
 * @property {InstanceData} data - data from Instance Query
 */
/**
 * Represents the Cozy's context parameters
 *
 * @typedef {object} ContextData
 * @property {string} [default_redirection] - Redirect to a specific route after the login (format: 'appslug/#/path/to/route')
 * @property {string} [onboarded_redirection] - Redirect to a specific route after the onboarding (format: appslug/#/path/to/route')
 * @property {string} [help_link] - Link that the user can use to get help (i.e. 'https://forum.cozy.io/')
 * @property {string} [manager_url] - Url of the instance's Manager that can be use to enable/disable premium features
 * @property {boolean} [enable_premium_links] - Whether or not the Cozy can show links to the Manager in order to enable/disable premium features
 */
/**
 * Represents the Cozy's context parameters
 *
 * @typedef {object} Context
 * @property {ContextData} data - data from Context Query
 */
/**
 * Represents the Cozy's disk usage
 *
 * @typedef {object} DiskUsageData
 * @property {string} [quota] - Value in bytes representing the maximum space available. Omitted means unlimited
 * @property {string} used - Value in bytes representing the space used
 * @property {string} files - Value in bytes representing the space used by files in their last version
 * @property {string} versions - Value in bytes representing the space used by files in their older version
 * @property {string} [trash] - Value in bytes representing the space used by files in the trash
 */
/**
 * Represents the Cozy's disk usage
 *
 * @typedef {object} DiskUsage
 * @property {DiskUsageData} data - data from DiskUsage Query
 */
/**
 * Represents the Cozy's instance info (instance level parameters, context level parameters and disk usage)
 *
 * @typedef {object} InstanceInfo
 * @property {boolean} isLoaded - Whether or not the queries have been loaded
 * @property {Instance} instance - The Cozy's instance parameters
 * @property {Context} context - The Cozy's context parameters
 * @property {DiskUsage} diskUsage - The Cozy's disk usage
 */
/**
 * @typedef {Object} CountryISO
 * @property {string} code2 - ISO 3166-1 alpha-2
 * @property {string} code3 - ISO 3166-1 alpha-3
 * @property {string} number - ISO 3166-1 numeric
 */
/**
 * @typedef {Object} Country
 * @property {string} code2 - ISO 3166-1 alpha-2
 * @property {string} code3 - ISO 3166-1 alpha-3
 * @property {string} number - ISO 3166-1 numeric
 * @property {string} name - Country name
 */
declare const _default: {};
export default _default;
