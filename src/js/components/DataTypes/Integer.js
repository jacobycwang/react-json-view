import React from 'react'
import DataTypeLabel from './DataTypeLabel'
import { detectAndFormatTimestamp } from './../../helpers/util'

// theme
import Theme from './../../themes/getStyle'

export default class extends React.PureComponent {
  render () {
    const type_name = 'int'
    const { props } = this
    const { value, displayTimestamp } = props

    // Detect if this value is likely a Unix timestamp
    const timestampInfo = displayTimestamp ? detectAndFormatTimestamp(value) : null

    return (
      <div {...Theme(props.theme, 'integer')}>
        <DataTypeLabel type_name={type_name} {...props} />
        {value}
        {timestampInfo && (
          <span
            {...Theme(props.theme, 'integer-timestamp-helper')}
            style={{
              marginLeft: '8px',
              opacity: 0.6,
              fontSize: '0.9em',
              fontStyle: 'italic'
            }}
          >
            ({timestampInfo.localeString})
          </span>
        )}
      </div>
    )
  }
}
