import html from './html';
import Effects from './Effects';

export default function Page() {
  return (<><main dangerouslySetInnerHTML={{ __html: html }} /><Effects /></>);
}
