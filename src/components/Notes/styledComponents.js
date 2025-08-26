// Style your elements here
import styled from 'styled-components'

export const MainContainer = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
`

export const NotesContainer = styled.div`
  width: 90%;
  display: flex;
  flex-direction: column;
  margin-top: 48px;
  margin-bottom: 48px;
  @media screen and (min-width: 768px) {
    width: 80%;
    max-width: 1200px;
  }
`

export const Heading = styled.h1`
  color: #4c63b6;
  font-size: 24px;
  font-family: 'Bree Serif';
  font-weight: normal;
  text-align: center;
  margin: 0px;
  line-height: 1.33;
  @media screen and (min-width: 768px) {
    line-height: 1.5;
    font-size: 48px;
    font-family: 'Bree Serif';
  }
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  border: 1px solid #d8d8d8;
  border-radius: 5px;
  padding: 16px;
  margin-top: 32px;
  box-shadow: 0px 4px 14px #aab8c8;
  @media screen and (min-width: 768px) {
    margin-top: 64px;
    padding: 24px;
  }
`

export const TitleInput = styled.input`
  color: #475569;
  font-size: 16px;
  font-family: 'Roboto';
  font-weight: 500;
  line-height: 1.33;
  border: none;
  outline: none;
`

export const NoteTextArea = styled.textarea`
  color: #1e293b;
  font-size: 16px;
  font-family: 'Roboto';
  line-height: 1.4;
  border: none;
  margin-top: 32px;
  outline: none;
`

export const AddButton = styled.button`
  background-color: #4c63b6;
  color: #ffffff;
  font-size: 16px;
  font-family: 'Roboto';
  align-self: flex-end;
  border: none;
  border-radius: 4px;
  padding: 12px 24px;
  line-height: 1.33;
  margin-right: 12px;
  margin-top: 8px;
  margin-bottom: 8px;
  @media screen and (min-width: 768px) {
    margin-right: 24px;
  }
`

export const Image = styled.img`
  width: 80px;
  @media screen and (min-width: 768px) {
    width: 141px;
  }
`

export const EmptyNotesViewContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  flex-grow: 1;
`

export const EmptyNotesHeading = styled.h1`
  color: #475569;
  font-size: 20px;
  font-family: 'Roboto';
  font-weight: 500;
  line-height: 1.8;
  margin-top: 24px;
  margin-bottom: 8px;
  @media screen and (min-width: 768px) {
    font-size: 24px;
    font-family: 'Roboto';
  }
`

export const Description = styled.p`
  color: #475569;
  font-size: 14px;
  font-family: 'Roboto';
  line-height: 1.33;
  margin: 0px;
  margin-top: 4px;
  @media screen and (min-width: 768px) {
    line-height: 1.5;
    font-size: 16px;
    font-family: 'Roboto';
  }
`

export const NotesList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  margin-top: 24px;
  padding-left: 0;
  list-style-type: none;
  @media screen and (min-width: 768px) {
    margin-top: 32px;
  }
`
