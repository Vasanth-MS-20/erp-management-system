/* eslint-disable @typescript-eslint/ban-ts-comment */

const userLocale = navigator.language || 'en-US'

type InputType = 'date' | 'time' | 'datetime'
type description = 'short' | 'long'
export const formatDate = (date: string, type: InputType, des?: description ) => {
  const options = {
    weekday: des === 'short' ? 'short' : 'long',
    year: 'numeric',
    month: des === 'short' ? 'short' : 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric'
  }

  if(type === 'datetime')
  //   @ts-ignore
  return new Intl.DateTimeFormat(userLocale, options).format(new Date(date))

  if(type === 'date'){
    const { day, month, year } = options
    const options2 = {
      day,
      month,
      year
    }
    //   @ts-ignore
    return new Intl.DateTimeFormat(userLocale, options2).format(new Date(date))
  }

  if(type === 'time'){
    const { hour, minute, second } = options
    const options3 = {
      hour,
      minute,
      second
    }
    //   @ts-ignore
    return new Intl.DateTimeFormat(userLocale, options3).format(new Date(date))
  }
}