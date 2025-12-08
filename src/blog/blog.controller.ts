import { Body, Controller, Delete, Get, Logger, Param, Post, Put } from '@nestjs/common';

@Controller('blog')
export class BlogController {
    @Get()
    getAll() {
        Logger.log('get all articles', 'BlogController');
        return[];
    }

    @Get(':articleId')
    getOne(@Param('articleId') articleId){
        Logger.log('Get one article', 'BlogController');
        return 'getOneArticle';
    }

    @Post()
    create(@Body() articleDto){
        Logger.log('Create an article', 'BlogController');
        return 'created article';
    }

    @Put(':articleId')
    update(@Param('articleId') articleId, @Body() articleDto){
    Logger.log('Update an article', 'BlogController');
        return 'updated article';
    }

@Delete(':articleId')
remove(@Param('articleId') articleId){
    Logger.log('Delete an article', 'BlogController');
    return 'deleted article';
}
}
