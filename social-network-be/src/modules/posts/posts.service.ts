import {
  BadRequestException,
  HttpException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { UploadService } from '../upload/upload.service';
import { InjectModel } from '@nestjs/mongoose';
import { Post } from 'src/schemas/post.schema';
import mongoose, { Model, Types } from 'mongoose';
import { Comment } from 'src/schemas/comment.schema';
import { PostsGateway } from './posts.gateway';
import { NotificationService } from '../notification/notification.service';
import axios from 'axios';

@Injectable()
export class PostsService {
  constructor(
    private readonly postsGateway: PostsGateway,
    private readonly uploadService: UploadService,
    private readonly notificationService: NotificationService,
    @InjectModel(Post.name) private postModel: Model<Post>,
    @InjectModel(Comment.name) private commentModel: Model<Comment>,
  ) {}

  //Create Post
  async createPost(user: any, data: CreatePostDto) {
    try {
      data['user_id'] = user._id.toString();
      let urls: any = [];
      if (data.images.length) {
        urls = await this.uploadService.uploadFiles(data.images);
      }
      data['images'] = urls;
      const newPost = await this.postModel.create(data);
      return newPost;
    } catch (error) {
      return error;
    }
  }

  //Get Post Feed
  // type dùng để xem lấy ở feed thì public, còn trong prf của chính user đó thì lấy myprofile
  async getPostFeed(user: any, page: number, limit: number, type: string) {
    try {
      const skip = (page - 1) * limit;
      let posts: any = [];
      switch (type) {
        case 'feed':
          posts = await this.postModel
            .find({
              $or: [
                { visibility: 'public' },
                {
                  $and: [
                    { user_id: { $in: user.followings } },
                    { visibility: { $ne: 'private' } },
                  ],
                },
                { user_id: user._id },
              ],
            })
            .populate('user_id', 'fullname avatar')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);
          break;
        case 'myprofile':
          posts = await this.postModel
            .find({ user_id: user._id })
            .populate('user_id', 'fullname avatar')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);
          break;
      }
      return posts;
    } catch (error) {
      console.log(error);
    }
  }

  //Get Post Detail
  async getPostDetail(user: any, id: string) {
    try {
      if (!Types.ObjectId.isValid(id)) {
        throw new BadRequestException('ID bài viết không hợp lệ');
      }
      const postDetail = await this.postModel
        .findOne({
          $or: [
            {
              _id: id,
              visibility: 'public',
            },
            {
              _id: id,
              user_id: user.id,
            },
          ],
        })
        .populate('user_id', 'fullname avatar');
      if (!postDetail) {
        throw new NotFoundException('Không tìm thấy bài viết hợp lệ');
      }
      return postDetail;
    } catch (error) {
      throw error;
    }
  }

  //GET ALL POST IN PROFILE
  async getPostInProfile(
    user_id: string,
    user: any,
    page: number,
    limit: number,
  ) {
    try {
      const skip = (page - 1) * limit;
      let posts: any = [];

      //Nếu là chính chủ user thì lấy cả bài private còn ngược lại thì chỉ lấy public;
      if (user._id === user_id) {
        posts = await this.postModel
          .find({
            user_id: user_id,
          })
          .limit(limit)
          .skip(skip)
          .sort({ createdAt: -1 });
      } else {
        posts = await this.postModel
          .find({
            user_id: user_id,
            visibility: 'public',
          })
          .limit(limit)
          .skip(skip)
          .sort({ createdAt: -1 });
      }
      return posts;
    } catch (error) {
      return error;
    }
  }

  //UpdatePost
  async updatePost(user: any, id: string, data: any) {
    try {
      let urls: any = [];
      if (data.images.length > 0) {
        urls = await this.uploadService.uploadFiles(data.images);
        data['images'] = urls;
      }
      if (data['images'].length === 0) delete data['images'];
      const postUpdated = await this.postModel.updateOne(
        {
          _id: id,
          user_id: user._id,
        },
        {
          $set: data,
        },
      );
      return postUpdated;
    } catch (error) {
      throw error;
    }
  }

  //deletePost
  async deletePost(user: any, id: string) {
    try {
      const deletePost = await this.postModel.deleteOne({
        _id: id,
        user_id: user.id,
      });
      return deletePost;
    } catch (error) {
      throw error;
    }
  }

  //LikePost
  async likePost(user: any, id: string) {
    try {
      await this.postModel.updateOne(
        {
          _id: id,
        },
        {
          $addToSet: { likes: user._id },
        },
      );
      const post = await this.postModel
        .findById(id)
        .populate('user_id', 'avatar fullname');
      return this.postsGateway.handleLikePost(post, user);
    } catch (error) {
      throw error;
    }
  }

  //UNLikePost
  async unLikePost(user: any, id: string) {
    try {
      await this.postModel.updateOne(
        {
          _id: id,
        },
        {
          $pull: { likes: user._id },
        },
      );
      const post = await this.postModel
        .findById(id)
        .populate('user_id', 'fullname avatar');
      return this.postsGateway.handleUnLikePost(post, user);
    } catch (error) {
      throw error;
    }
  }

  //Comment post
  async commentPost(user: any, id: string, data: any, image: any) {
    try {
      let url: any = [];
      const content: string = data.content;
      data['user_id'] = user._id;
      if (image) {
        url = await this.uploadService.uploadFile(image);
      }
      const ML_SERVICE = process.env.ML_SERVICE

      //Phần predict toxic

      const apiMachinelearning = `${ML_SERVICE}`;
      const response = await axios.post(apiMachinelearning, { text: content });
      const isToxic: boolean = response.data.isToxic === 'toxic';

      //End Phần predict toxic

      const comment = {
        post_id: id,
        user_id: user._id,
        content: content,
        image: url,
        toxic: isToxic,
      };
      const newComment = await this.commentModel.create(comment);
      if (!newComment.toxic) {
        const post = await this.postModel.findById(id);
        await this.postsGateway.handlePostComment(post, user);
      }
      return newComment;
    } catch (error) {
      throw error;
    }
  }

  //Delete Comment
  async deleteComment(user: any, id: string) {
    try {
      const deleted = await this.commentModel.deleteOne({
        _id: id,
        user_id: user._id,
      });
      // return this.notificationService.removeNotification()
    } catch (error) {
      throw error;
    }
  }

  // Get all comment
  async getAllComment(id: string, limit: number, page: number) {
    try {
      const skip: number = (page - 1) * limit;
      const comments = await this.commentModel
        .find({
          post_id: id,
          toxic: false,
        })
        .limit(limit)
        .skip(skip)
        .sort({ createdAt: -1 })
        .populate('user_id', 'fullname avatar');
      return comments;
    } catch (error) {
      throw error;
    }
  }
}
