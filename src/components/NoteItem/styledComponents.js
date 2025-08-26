// Style your elements here
import styled from 'styled-components'

export const ListItem = styled.li`
  width: 100%;
  display: flex;
  flex-direction: column;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  padding: 24px 16px;
  margin-bottom: 16px;
  @media screen and (min-width: 768px) {
    width: 31%;
    min-width: 257px;
    margin: 0px 8px 24px 8px;
  }
`

export const Title = styled.h1`
  margin: 0px;
  line-height: 1.33;
  color: #334155;
  font-size: 24px;
  font-family: 'Roboto';
  font-weight: 500;
`

export const Note = styled.p`
  margin: 0px;
  line-height: 1.33;
  color: #334155;
  font-size: 14px;
  font-family: 'Roboto';
  font-weight: 500;
`
