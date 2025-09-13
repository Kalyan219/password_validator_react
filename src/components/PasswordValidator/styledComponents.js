import styled from 'styled-components'

export const MainContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #24263c;
  min-height: 100vh;
`
export const PasswordValidatorContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #383a4e;
  border-radius: 12px;
  height: 33vh;
  min-width: 325px;
  box-shadow: 0px 1px 1px #434451;
`
export const Heading = styled.h1`
  color: #ffffff;
  font-family: 'Roboto';
  font-size: 24px;
  font-weight: 500;
  margin-top: 20px;
  line-height: 1.2;
`

export const Text = styled.p`
  color: #f8fafc;
  font-family: 'Roboto';
  font-size: 12px;
  width: 80%;
  text-align: center;
  margin-top: 12px;
  margin-bottom: 16px;
  line-height: 1.33;
`
export const PasswordInput = styled.input`
  color: #475569;
  background-color: #edeeff;
  height: 43px;
  font-size: 14px;
  min-width: 64%;
  margin-top: 16px;
  border: 1px solid #24263c;
  border-radius: 4px;
  outline: none;
`
export const ErrorMessage = styled.p`
  color: #ef4444;
  font-family: 'Roboto';
  font-size: 8px;
  margin-top: 8px;
  line-height: 1.2;
`
