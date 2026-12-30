import * as React from 'react';

/** True while nothing can be sent to the bot (see KoreChat.isSendBlocked). */
export const SendBlockedContext = React.createContext<boolean>(false);
