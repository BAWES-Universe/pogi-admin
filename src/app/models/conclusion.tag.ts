import { Tag } from "./tag";
import { Conclusion } from "./conclusion";

export class ConclusionTag {
    conclusion_tag_uuid: string; 
    conclusion_uuid: string;
    tag_uuid: string;
    conclusion: Conclusion;
    tag: Tag;    
}