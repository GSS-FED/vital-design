import"./modulepreload-polyfill-B5Qt9EMX.js";import"./popup-BUfNaepC.js";import"./field-CnKf_Joj.js";import"./checkbox-D-vYerKX.js";import"./switch-DFVVH3zc.js";import{f as t}from"./frame-CSXQ1Ejm.js";import"./modal-attribute-Dq5xoPP_.js";import"./preload-helper-mx-T7EKx.js";import"./field-CkqLRVl0.js";import"./switch-DC9VxQhz.js";import"./checkbox-DTh4un_c.js";const e=`<script type="module">
  import '@ui-sdk/web/button';
  import '@ui-sdk/web/field';
  import '@ui-sdk/web/input';
  import '@ui-sdk/web/select';
  import '@ui-sdk/web/switch';
<\/script>

<form data-slot="field-group">
  <ui-field name="email">
    <ui-field-label>Email</ui-field-label>
    <ui-input><input required value="team@vital.design" /></ui-input>
  </ui-field>

  <ui-field data-orientation="horizontal">
    <ui-field-label>Weekly digest</ui-field-label>
    <ui-switch default-checked><ui-switch-thumb></ui-switch-thumb></ui-switch>
  </ui-field>

  <ui-field name="region">
    <ui-field-label>Region</ui-field-label>
    <ui-select default-value="taipei">
      <ui-select-trigger>
        <button type="button"><ui-select-value></ui-select-value></button>
      </ui-select-trigger>
      <ui-select-content side-offset="8">
        <ui-select-item value="taipei">
          <ui-select-item-text>Taipei</ui-select-item-text>
        </ui-select-item>
        <ui-select-item value="tokyo">
          <ui-select-item-text>Tokyo</ui-select-item-text>
        </ui-select-item>
      </ui-select-content>
    </ui-select>
  </ui-field>

  <div class="form-actions">
    <ui-button><button type="button" data-theme="default">Cancel</button></ui-button>
    <ui-button><button type="button" data-theme="primary">Save</button></ui-button>
  </div>
</form>
`;document.getElementById("app").innerHTML=e;t();
