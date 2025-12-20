import { notFound } from "next/navigation"
import { getCategoryDetail, getNewsList } from "@/app/_libs/microcms";
import NewsList from "@/app/_components/NewsList";
import Pagenation from "@/app/_components/Pagination";
import { NEWS_LIST_LIMIT } from "@/app/_constants";

type Props = {
    params: {
        id: string;
        current: string;
    };
};

export default async function Page({ params }: Props) {
    const { current } = await params;
    const now = parseInt(current, 10);
    if (Number.isNaN(now) || now < 1){
        notFound();
    }

    const category = await getCategoryDetail(params.id).catch(notFound);

    const { contents: news, totalCount } = await getNewsList({
        filters: `category[equals]${category.id}`,
        limit: NEWS_LIST_LIMIT,
        offset: NEWS_LIST_LIMIT * (now - 1),
    });
    if (news.length === 0) {
        notFound();
    }
    return (
        <>
            <NewsList news={news} />
            <Pagenation totalCount={totalCount} current={now} basePath={`/news/category/${category.id}`} />
        </>
    );
}