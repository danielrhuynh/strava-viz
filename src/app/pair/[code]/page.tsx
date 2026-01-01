import { ClientJoinPair, iClientJoinPair } from "./client-join";

interface iPairPage {
    params: Promise<iClientJoinPair>;
}

const PairPage = async ({ params }: iPairPage) => {
    const { code } = await params;
    return <ClientJoinPair code={code} />;
};

export default PairPage;
