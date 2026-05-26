import {Text, View} from "react-native";
import styled from "styled-components/native";

export const HomePage = () => {
    return (
        <Container>
            <Greetings>
                <GreetingsTitle>
                    <GreetingsSpan>Hello,</GreetingsSpan>
                    <GreetingsText>James Backster</GreetingsText>
                </GreetingsTitle>
                <GreetingsAvatar source={require('../assets/Frame.png')} />
            </Greetings>
        </Container>
    )
}

const Container = styled.SafeAreaView`
    flex: 1;
    padding: 75px 20px 20px 20px;
`

const Greetings = styled.View`
    width: 100%;
    display: flex;
    justify-content: space-between;
    flex-direction: row;
`
const GreetingsTitle = styled.View`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
`
const GreetingsSpan = styled.Text`
    color: #8696BB;
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 120%;
`
const GreetingsText = styled.Text`
    color: #0D1B34;
    font-size: 20px;
    font-style: normal;
    font-weight: 700;
    line-height: 110%;

`
const GreetingsAvatar = styled.Image`

`