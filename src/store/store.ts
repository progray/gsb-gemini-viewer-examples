import { atom } from "recoil";

export const titleState = atom({
    key: "title",
    default: ""
});

export const urlState = atom({
    key: "url",
    default: ""
});

export const collapsedState = atom({
    key: "collapsed",
    default: true
});

export const selectedModelIdState = atom({
    key: "selectedModelId",
    default: null as string | null
});

export const isSelectionPanelVisibleState = atom({
    key: "isSelectionPanelVisible",
    default: false
});