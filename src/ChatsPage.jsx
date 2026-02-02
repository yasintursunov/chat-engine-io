import { PrettyChatWindow } from 'react-chat-engine-pretty'

const ChatsPage = (props) => {
    return (
        <div style={{height: '100vh'}}>
            <PrettyChatWindow
                projectId='262e966e-efed-40df-9aee-bdcfaae16584'
                username={props.user.username}
                secret={props.user.username}
                style={{ height: '100%'}}
            />
        </div>
    )
}

export default ChatsPage