import {useFormContext} from 'react-hook-form';
import {UpdateChannelPayload} from '@common/admin/channels/requests/use-update-channel';
import {FormSwitch} from '@common/ui/forms/toggle/switch';
import {Trans} from '@common/i18n/trans';
import React from 'react';

interface Props {
  className?: string;
}
export function ChannelGenreSwitch({className}: Props) {
  const {watch, setValue} = useFormContext<UpdateChannelPayload>();
  if (watch('config.contentType') === 'autoUpdate') {
    return null;
  }
  return (
    <FormSwitch
      className={className}
      name="config.restriction"
      value="genre"
      onChange={e => {
        if (e.target.checked) {
          (setValue as any)('config.restrictionModelId', 'urlParam');
        }
      }}
      description={
        <Trans message="Filter this channel contents by genre specified in the url." />
      }
    >
      <Trans message="Filter by genre" />
    </FormSwitch>
  );
}
