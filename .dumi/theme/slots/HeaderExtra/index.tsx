import React, { type FC } from 'react';
import packageInfo from '../../../../package.json';

const { version } = packageInfo;

const HeaderExtra: FC = () => {
  return (
    <div
      className="dumi-default-lang-select"
      style={{
        borderInlineStart: '1px solid #d0d5d8',
        marginInlineStart: 15,
        paddingInlineStart: 5
      }}
    >
      <select
        style={{ paddingTop: 1, paddingBottom: 1 }}
        value={version}
        // onChange={(e) => {
        //   if (e.target.value !== version) {
        //     window.open('http://ui-v1.msxfcloud.test/', '_blank');
        //   }
        // }}
      >
        <option value={version}>{version}</option>
        <option value="1.x">1.x</option>
      </select>
    </div>
  );
};

export default HeaderExtra;
